import { getWeekRange } from "@/shared/lib/date";
import { makeAutoObservable, runInAction } from "mobx";
import { habitApi } from "../api/habit.api";
import { habitCompletionApi } from "../api/habitCompletion.api";
import { buildHabitWeekViews } from "../lib/build-habit-week-views";
import { STREAK_HISTORY_DAYS } from "../lib/calculate-habit-streak";
import type {
  CreateHabitDto,
  Habit,
  HabitCompletion,
  HabitWeekView,
} from "./types";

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
    return (
      this.completionRevision.get(this.completionCellKey(habitId, date)) ===
      revision
    );
  }

  private findCompletionIndex(habitId: string, date: string) {
    return this.habitCompletions.findIndex(
      (item) => item.habit_id === habitId && item.date === date,
    );
  }

  async ensureHabitWeekViewsLoaded() {
    if (this.habits.length > 0 || this.isHabitWeekViewsLoading) return;
    this.isHabitWeekViewsLoading = true;
    try {
      await Promise.all([this.getHabits(), this.getHabitCompletions()]);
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
  }

  async changeHabitCompletion(
    id: string,
    date: string,
    status: "done" | "missed" | "pending",
  ) {
    const nextStatus: "done" | "missed" = status === "done" ? "missed" : "done";
    const revision = this.bumpCompletionRevision(id, date);

    const index = this.findCompletionIndex(id, date);
    const previous: HabitCompletion | null =
      index === -1 ? null : { ...this.habitCompletions[index] };

    if (index === -1) {
      this.habitCompletions.push({ habit_id: id, date, status: nextStatus });
    } else {
      this.habitCompletions[index] = {
        ...this.habitCompletions[index],
        status: nextStatus,
      };
    }

    try {
      const updated = await habitCompletionApi.upsert(id, date, nextStatus);
      runInAction(() => {
        if (!this.isLatestCompletionRevision(id, date, revision)) return;
        const currentIndex = this.findCompletionIndex(id, date);
        if (currentIndex !== -1) {
          this.habitCompletions[currentIndex] = updated;
        }
      });
      return updated;
    } catch (error) {
      runInAction(() => {
        if (!this.isLatestCompletionRevision(id, date, revision)) return;
        const currentIndex = this.findCompletionIndex(id, date);
        if (currentIndex === -1) return;
        if (previous === null) {
          this.habitCompletions.splice(currentIndex, 1);
        } else {
          this.habitCompletions[currentIndex] = previous;
        }
      });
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
    if (!this.habits.some((item) => item.id === id)) {
      throw new Error("Ошибка обновления: привычка не найдена");
    }

    const updated = await habitApi.update(id, dto);
    runInAction(() => {
      const index = this.habits.findIndex((item) => item.id === id);
      if (index !== -1) this.habits[index] = updated;
    });
  }

  async removeHabit(id: string) {
    const index = this.habits.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Ошибка удаления: привычка не найдена");

    const removed = this.habits[index];
    this.habits.splice(index, 1);

    try {
      await habitApi.remove(id);
    } catch (error) {
      runInAction(() => {
        this.habits.splice(Math.min(index, this.habits.length), 0, removed);
      });
      throw error;
    }
  }
}

export const habitStore = new HabitStore();
