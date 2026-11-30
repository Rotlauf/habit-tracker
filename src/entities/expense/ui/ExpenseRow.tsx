import type { Expense } from "../model/types";
import { formatExpenseAmount, formatExpenseDate } from "../lib/format";
import ExpenseCategoryTag from "./ExpenseCategoryTag";
import ExpenseRowActions from "./ExpenseRowActions";
import styles from "./ExpenseRow.module.scss";

export type ExpenseRowProps = {
  expense: Expense;
  onEdit?: (expense: Expense) => void;
  onRemove?: (id: string) => void;
};

const ExpenseRow = ({ expense, onEdit, onRemove }: ExpenseRowProps) => {
  const title = expense.description?.trim() || "Без описания";

  return (
    <div className={styles.row} role="row">
      <div className={styles.cell} role="cell">
        <time dateTime={expense.date}>{formatExpenseDate(expense.date)}</time>
      </div>

      <div className={styles.cell} role="cell">
        <ExpenseCategoryTag categoryId={expense.category_id} />
      </div>

      <div className={`${styles.cell} ${styles.cell_grow}`} role="cell">
        <span className={styles.title}>{title}</span>
      </div>

      <div className={styles.cell} role="cell">
        <span className={styles.amount}>
          {formatExpenseAmount(expense.amount)}
        </span>
      </div>

      <div className={styles.cell} role="cell">
        <ExpenseRowActions
          onEdit={onEdit ? () => onEdit(expense) : undefined}
          onRemove={onRemove ? () => onRemove(expense.id) : undefined}
        />
      </div>
    </div>
  );
};

export default ExpenseRow;