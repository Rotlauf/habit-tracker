import type { ExpenseFilters } from "@/entities/expense";
import { useState } from "react";

export const useExpenseFilters = () => {
  const [filters, setFilters] = useState<ExpenseFilters>({
    period: null,
    categoryId: undefined,
    query: undefined,
  });

  return { filters, setFilters };
};
