import styles from "./ExpenseRowActions.module.scss";

type ExpenseRowActionsProps = {
  onEdit?: () => void;
  onRemove?: () => void;
};

const ExpenseRowActions = ({ onEdit, onRemove }: ExpenseRowActionsProps) => {
  if (!onEdit && !onRemove) {
    return null;
  }

  return (
    <div className={styles.actions}>
      {onEdit && (
        <button
          type="button"
          className={styles.action}
          onClick={onEdit}
          aria-label="Редактировать"
        >
          <EditIcon />
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          className={`${styles.action} ${styles.action_danger}`}
          onClick={onRemove}
          aria-label="Удалить"
        >
          <DeleteIcon />
        </button>
      )}
    </div>
  );
};

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
    <path
      fill="currentColor"
      d="M11.5 2.1a1.2 1.2 0 0 1 1.7 1.7l-8.2 8.2-2.3.5.5-2.3 8.3-8.1Z"
    />
  </svg>
);

const DeleteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
    <path
      fill="currentColor"
      d="M5 2h6v1H5V2Zm-1.5 2h9l-.4 8.2a1 1 0 0 1-1 .8H5.1a1 1 0 0 1-1-.8L3.5 4ZM4 5.2l.3 6.6h7.4l.3-6.6H4Zm2 1.3h1v5h-1v-5Zm3 0h1v5H9v-5Z"
    />
  </svg>
);

export default ExpenseRowActions;