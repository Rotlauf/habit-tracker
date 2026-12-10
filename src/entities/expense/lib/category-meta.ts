import { EXPENSE_CATEGORIES, type CategoryId } from "../model/types";

const TAG_VARIANT: Record<CategoryId, string> = {
  food: "magenta",
  transport: "blue",
  cafe: "gold",
  health: "green",
  entertainment: "red",
  other: "purple",
};

export const getCategoryMeta = (categoryId: CategoryId) => {
  const category = EXPENSE_CATEGORIES.find((item) => item.id === categoryId);

  return {
    label: category?.label ?? categoryId,
    tagVariant: TAG_VARIANT[categoryId] ?? "blue",
  };
};
