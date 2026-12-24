import type { Dayjs } from "dayjs";
import type { CategoryId } from "./types";
export type ExpenseFormValues = {
  id?: string;
  amount?: number;
  category_id?: CategoryId;
  date?: Dayjs;
  description?: string;
};
