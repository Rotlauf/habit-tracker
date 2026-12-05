import { RemoveExpenseButton } from "@/features/remove-expense";
import UpdateExpenseTrigger from "@/features/update-expense/ui/UpdateExpenseTrigger";
import { Space } from "antd";
import type { Expense } from "../model/types";

type ExpenseRowActionsProps = {
  expense: Expense;
};

const ExpenseRowActions = ({ expense }: ExpenseRowActionsProps) => {
  return (
    <Space size="middle">
      <UpdateExpenseTrigger expense={expense} />
      <RemoveExpenseButton id={expense.id} />
    </Space>
  );
};

export default ExpenseRowActions;
