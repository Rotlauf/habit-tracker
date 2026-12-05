import type { Rule } from "antd/es/form";
import { MAX_DESCRIPTION_LENGTH } from "@/entities/expense";
export const expenseRules = {
  amount: [
    { required: true, message: "Укажите сумму" },
    { type: "number", min: 1, message: "Укажите сумму" },
  ] satisfies Rule[],
  category_id: [
    { required: true, message: "Выберите категорию" },
  ] satisfies Rule[],
  date: [{ required: true, message: "Укажите дату" }] satisfies Rule[],
  description: [
    { max: MAX_DESCRIPTION_LENGTH, message: "Не больше 100 символов" },
  ] satisfies Rule[],
};
