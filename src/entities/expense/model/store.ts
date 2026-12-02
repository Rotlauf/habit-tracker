import { makeAutoObservable, runInAction } from "mobx/src/internal.js";
import type { CreateExpenseDto, Expense } from "./types";
import { expenseApi } from "../api/expense.api";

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
      this.items.push(created as Expense);
    });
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

  async remove(id: string) {
    this.isLoading = true;
    try {
      await expenseApi.remove(id);
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }
}

export const expenseStore = new ExpenseStore();
