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
import { getWeekRange } from "../lib/week-range";

export class HabitStore {
  habits: Habit[] = [];
  habitCompletions: HabitCompletion[] = [];
  isHabitWeekViewsLoading = false;
  constructor() {
    makeAutoObservable(this);
  }

  async ensureHabitWeekViewsLoaded() {
    if (this.habitWeekViews.length > 0 || this.isHabitWeekViewsLoading) return;
    this.isHabitWeekViewsLoading = true;
    try {
      await this.getHabits();
      await this.getHabitCompletions();
    } finally {
      this.isHabitWeekViewsLoading = false;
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
    const habitCompletions = await habitCompletionApi.getAll(
      getWeekRange(new Date()),
    );
    runInAction(() => {
      this.habitCompletions = habitCompletions;
    });
    return this.habitCompletions;
  }

  async add(habit: CreateHabitDto) {
    const newHabit = await habitApi.create(habit);
    runInAction(() => {
      this.habits.unshift(newHabit);
    });
  }

  async update(id: string, dto: CreateHabitDto) {
    console.log(222222222);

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
