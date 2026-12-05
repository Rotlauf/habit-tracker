import type { Dayjs } from "dayjs";
import type { CategoryId } from "@/entities/expense";
export type ExpenseFormValues = {
  id?: string;
  amount?: number;
  category_id?: CategoryId;
  date?: Dayjs;
  description?: string;
};
