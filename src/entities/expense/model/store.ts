import { makeAutoObservable, runInAction } from "mobx/src/internal.js";
import type { CreateExpenseDto, Expense, Filters } from "./types";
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

  getFiltered(filters: Filters) {
    console.log(this.items)
    return this.items
      .filter((expense) => {
        if (filters.period) {
          if (
            new Date(expense.date) < filters.period[0] ||
            new Date(expense.date) > filters.period[1]
          )
            return false;
        }
        if (filters.categoryId) {
          if (expense.category_id !== filters.categoryId) return false;
        }
        if (filters.query) {
          if (!expense.description?.includes(filters.query)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}

export const expenseStore = new ExpenseStore();
