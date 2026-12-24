import { makeAutoObservable, runInAction } from "mobx";
import type { CreateExpenseDto, Expense } from "./types";
import { expenseApi } from "../api/expense.api";
import { compareExpenseDesc } from "../lib/compare-expense-desc";

export class ExpenseStore {
  items: Expense[] = [];
  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  async add(dto: CreateExpenseDto) {
    const created = await expenseApi.create(dto);

    runInAction(() => {
      const index = this.items.findIndex(
        (item) => compareExpenseDesc(created, item) >= 0,
      );
      this.items.splice(index === -1 ? this.items.length : index, 0, created);
    });
  }

  async ensureLoaded() {
    if (this.items.length > 0 || this.isLoading) return;
    await this.load();
  }

  get recentExpenses() {
    return this.items.slice(0, 5);
  }

  async load() {
    this.isLoading = true;
    try {
      const data = await expenseApi.getAll();
      runInAction(() => {
        this.items = data;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async update(id: string, dto: CreateExpenseDto) {
    if (!this.items.some((item) => item.id === id)) {
      throw new Error("Ошибка обновления: расход не найден");
    }

    const updated = await expenseApi.update(id, dto);
    runInAction(() => {
      const index = this.items.findIndex((item) => item.id === id);
      if (index !== -1) this.items[index] = updated;
    });
  }

  async remove(id: string) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Ошибка удаления: расход не найден");

    const removed = this.items[index];
    this.items.splice(index, 1);

    try {
      await expenseApi.remove(id);
    } catch (error) {
      runInAction(() => {
        this.items.splice(Math.min(index, this.items.length), 0, removed);
      });
      throw error;
    }
  }
}

export const expenseStore = new ExpenseStore();
