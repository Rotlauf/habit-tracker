import type { ColumnsType } from "antd/es/table";
import type { Expense } from "@/entities/expense/model/types";
import { formatExpenseAmount, formatExpenseDate } from "@/entities/expense/lib/format";
import ExpenseCategoryTag from "@/entities/expense/ui/ExpenseCategoryTag";
import ExpenseRowActions from "@/entities/expense/ui/ExpenseRowActions";

type ExpensesTableHandlers = {
  onEdit?: (expense: Expense) => void;
  onRemove?: (id: string) => void;
};

export const createExpensesTableColumns = ({
  onEdit,
  onRemove,
}: ExpensesTableHandlers): ColumnsType<Expense> => [
  {
    title: "Дата",
    dataIndex: "date",
    width: 144,
    render: (date: string) => (
      <time dateTime={date}>{formatExpenseDate(date)}</time>
    ),
  },
  {
    title: "Категория",
    dataIndex: "category_id",
    width: 192,
    render: (categoryId: Expense["category_id"]) => (
      <ExpenseCategoryTag categoryId={categoryId} />
    ),
  },
  {
    title: "Описание",
    dataIndex: "description",
    ellipsis: true,
    render: (description: string | undefined) =>
      description?.trim() || "Без описания",
  },
  {
    title: "Сумма",
    dataIndex: "amount",
    width: 176,
    render: (amount: number) => formatExpenseAmount(amount),
  },
  {
    title: "",
    key: "actions",
    width: 168,
    align: "right",
    render: (_, expense) => (
      <ExpenseRowActions
        onEdit={onEdit ? () => onEdit(expense) : undefined}
        onRemove={onRemove ? () => onRemove(expense.id) : undefined}
      />
    ),
  },
];