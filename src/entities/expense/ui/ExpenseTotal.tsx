import { Typography } from "antd";
import { formatExpenseAmount } from "../lib/format";

type ExpenseTotalProps = {
  amount: number;
};

export const ExpenseTotal = ({ amount }: ExpenseTotalProps) => {
  return (
    <Typography.Text strong>
      Итого за период: {formatExpenseAmount(amount)}
    </Typography.Text>
  );
};

export default ExpenseTotal;
