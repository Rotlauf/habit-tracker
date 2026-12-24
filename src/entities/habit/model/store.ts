import { makeAutoObservable, runInAction } from "mobx";
import type {
  CreateHabitDto,
  Habit,
  HabitCompletion,
  HabitWeekView,
} from "./types";
import { habitApi } from "../api/habit.api";
import { habitCompletionApi } from "../api/habitCompletion.api";
import { buildHabitWeekViews } from "../lib/build-habit-week-views";
import { STREAK_HISTORY_DAYS } from "../lib/calculate-habit-streak";
import { getWeekRange } from "../lib/week-range";
import { message } from "antd";

export class HabitStore {
  habits: Habit[] = [];
  habitCompletions: HabitCompletion[] = [];
  isHabitWeekViewsLoading = false;
  /** Последняя ревизия клика по ячейке habit_id + date (защита от гонок ответов). */
  private completionRevision = new Map<string, number>();

  constructor() {
    makeAutoObservable(this);
  }

  private completionCellKey(habitId: string, date: string) {
    return `${habitId}:${date}`;
  }

  private bumpCompletionRevision(habitId: string, date: string) {
    const key = this.completionCellKey(habitId, date);
    const revision = (this.completionRevision.get(key) ?? 0) + 1;
    this.completionRevision.set(key, revision);
    return revision;
  }

  private isLatestCompletionRevision(
    habitId: string,
    date: string,
    revision: number,
  ) {
    return this.completionRevision.get(this.completionCellKey(habitId, date)) === revision;
  }

  async ensureHabitWeekViewsLoaded() {
    if (this.habitWeekViews.length > 0 || this.isHabitWeekViewsLoading) return;
    this.isHabitWeekViewsLoading = true;
    try {
      await this.getHabits();
      await this.getHabitCompletions();
    } catch {
      message.error("Не удалось загрузить привычки");
    } finally {
      runInAction(() => {
        this.isHabitWeekViewsLoading = false;
      });
    }
  }

  get habitWeekViews(): HabitWeekView[] {
    return buildHabitWeekViews(
      this.habits,
      this.habitCompletions,
      getWeekRange(new Date()),
    );
  }

  async getHabits() {
    const habits = await habitApi.getAll();
    runInAction(() => {
      this.habits = habits;
    });
  }

  async getHabitCompletions() {
    const since = new Date();
    since.setDate(since.getDate() - STREAK_HISTORY_DAYS);
    const habitCompletions = await habitCompletionApi.getSince(since);
    runInAction(() => {
      this.habitCompletions = habitCompletions;
    });
    return this.habitCompletions;
  }

  async changeHabitComplition(
    id: string,
    date: string,
    status: "done" | "missed" | "pending",
  ) {
    const nextStatus: "done" | "missed" =
      status === "pending" ? "done" : status === "done" ? "missed" : "done";

    const revision = this.bumpCompletionRevision(id, date);

    const index = this.habitCompletions.findIndex(
      (item) => item.habit_id === id && item.date === date,
    );
    const previous: HabitCompletion | null =
      index === -1 ? null : { ...this.habitCompletions[index] };

    runInAction(() => {
      if (index === -1) {
        this.habitCompletions.push({
          habit_id: id,
          date,
          status: nextStatus,
        });
      } else {
        this.habitCompletions[index] = {
          ...this.habitCompletions[index],
          status: nextStatus,
        };
      }
    });

    try {
      const updated = await habitCompletionApi.upsert(id, date, nextStatus);
      runInAction(() => {
        if (!this.isLatestCompletionRevision(id, date, revision)) return;

        const currentIndex = this.habitCompletions.findIndex(
          (item) => item.habit_id === id && item.date === date,
        );
        if (currentIndex !== -1) {
          this.habitCompletions[currentIndex] = updated;
        }
      });
      return updated;
    } catch (error) {
      runInAction(() => {
        if (!this.isLatestCompletionRevision(id, date, revision)) return;

        const currentIndex = this.habitCompletions.findIndex(
          (item) => item.habit_id === id && item.date === date,
        );
        if (previous === null) {
          if (currentIndex !== -1) {
            this.habitCompletions.splice(currentIndex, 1);
          }
        } else if (currentIndex !== -1) {
          this.habitCompletions[currentIndex] = previous;
        }
      });
      message.error("Не удалось изменить завершение привычки");
      throw error;
    }
  }

  async add(habit: CreateHabitDto) {
    const newHabit = await habitApi.create(habit);
    runInAction(() => {
      this.habits.unshift(newHabit);
    });
  }

  async update(id: string, dto: CreateHabitDto) {
    const index = this.habits.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Ошибка обновления: привычка не найдена");

    const updated = await habitApi.update(id, dto);
    runInAction(() => {
      this.habits[index] = updated;
    });
  }

  async removeHabit(id: string) {
    const index = this.habits.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Ошибка удаления: привычка не найдена");

    const removed = this.habits[index];
    runInAction(() => {
      this.habits.splice(index, 1);
    });

    try {
      await habitApi.remove(id);
    } catch (error) {
      runInAction(() => {
        this.habits.splice(index, 0, removed);
      });
      throw error;
    }
  }
}

export const habitStore = new HabitStore();
