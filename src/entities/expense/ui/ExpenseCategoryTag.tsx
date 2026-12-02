import { Tag } from "antd";
import type { CategoryId } from "../model/types";
import { getCategoryMeta } from "../lib/category-meta";

type ExpenseCategoryTagProps = {
  categoryId: CategoryId;
};

const ExpenseCategoryTag = ({ categoryId }: ExpenseCategoryTagProps) => {
  const { label, tagVariant } = getCategoryMeta(categoryId);

  return (
    <Tag color={tagVariant} variant="outlined">
      {label}
    </Tag>
  );
};

export default ExpenseCategoryTag;
