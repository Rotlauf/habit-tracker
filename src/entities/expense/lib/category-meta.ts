import { EXPENSE_CATEGORIES, type CategoryId } from "../model/types";

export type CategoryTagVariant = "green" | "blue" | "gold";

const TAG_VARIANT: Record<CategoryId, CategoryTagVariant> = {
  food: "green",
  transport: "blue",
  cafe: "gold",
};

export const getCategoryMeta = (categoryId: CategoryId) => {
  const category = EXPENSE_CATEGORIES.find((item) => item.id === categoryId);

  return {
    label: category?.label ?? categoryId,
    tagVariant: TAG_VARIANT[categoryId] ?? "blue",
  };
};