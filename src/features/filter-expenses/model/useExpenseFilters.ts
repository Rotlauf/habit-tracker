import type { ExpenseFiltersType } from "@/entities/expense";
import { useState } from "react";

export const useExpenseFilters = () => {
  const [filters, setFilters] = useState<ExpenseFiltersType>({
    period: null,
    categoryId: undefined,
    query: undefined,
  });

  return { filters, setFilters };
};
