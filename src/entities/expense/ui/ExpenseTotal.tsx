import { Typography } from "antd";
import { formatExpenseAmount } from "../lib/format";
import styles from "./ExpenseTotal.module.scss";

type ExpenseTotalProps = {
  amount: number;
};

export const ExpenseTotal = ({ amount }: ExpenseTotalProps) => {
  return (
    <Typography.Text strong className={styles.expenseTotal}>
      Итого за период: {formatExpenseAmount(amount)}
    </Typography.Text>
  );
};

export default ExpenseTotal;
