import { makeAutoObservable, runInAction } from "mobx";
import type { CreateExpenseDto, Expense } from "./types";
import { expenseApi } from "../api/expense.api";
import { compareExpenseDesc } from "../lib/copmare-expense-desc";

export class ExpenseStore {
  items: Expense[] = [];
  isLoading = false;
  error: Error | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async add(dto: CreateExpenseDto) {
    const created = await expenseApi.create(dto);

    runInAction(() => {
      let index = this.items.length;
      for (let i = 0; i < this.items.length; i++) {
        if (compareExpenseDesc(created, this.items[i]) < 0) continue;
        index = i;
        break;
      }
      this.items.splice(index, 0, created);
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
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return;

    const updated = await expenseApi.update(id, dto);
    runInAction(() => {
      this.items[index] = updated;
    });
  }

  async remove(id: string) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new Error("Ошибка удаления: расход не найден");

    const removed = this.items[index];
    runInAction(() => {
      this.items.splice(index, 1);
    });

    try {
      await expenseApi.remove(id);
    } catch (error) {
      runInAction(() => {
        this.items.splice(index, 0, removed);
      });
      throw error;
    }
  }
}

export const expenseStore = new ExpenseStore();
