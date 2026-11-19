import styles from "./ExpenseRow.module.scss";
import { expenseStore } from "../model/store";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";

const ExpenseRow = observer(() => {
  const { items, isLoading } = expenseStore;
  useEffect(() => {
    expenseStore.load();
  }, []);
  console.log(items);

  return (
    <div className={styles["expense-row"]}>
      {isLoading && <div>Loading...</div>}

      {!isLoading &&
        items.map((item) => <div key={item.id}>{item.amount}</div>)}
    </div>
  );
});

export default ExpenseRow;
