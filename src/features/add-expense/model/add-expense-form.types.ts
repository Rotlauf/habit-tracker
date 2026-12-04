import type { Dayjs } from "dayjs";
import type { CategoryId } from "@/entities/expense";
export type AddExpenseFormValues = {
  amount?: number;
  category_id?: CategoryId;
  date?: Dayjs;
  description?: string;
};