import { expenseStore } from "@/entities/expense";
import { useState } from "react";

export function useRemoveExpenseSubmit() {
  const [removing, setRemoving] = useState(false);
  const remove = async (id: string) => {
    setRemoving(true);
    try {
      await expenseStore.remove(id);
    } finally {
      setRemoving(false);
    }
  };
  return { remove, removing };
}
