import type { Expense } from "@/entities/expense";
import { RemoveExpenseButton } from "@/features/remove-expense";
import { UpdateExpenseTrigger } from "@/features/update-expense";
import { Space } from "antd";

type ExpenseRowActionsProps = {
  expense: Expense;
};

export const ExpenseRowActions = ({ expense }: ExpenseRowActionsProps) => {
  return (
    <Space size="middle">
      <UpdateExpenseTrigger expense={expense} />
      <RemoveExpenseButton id={expense.id} />
    </Space>
  );
};
