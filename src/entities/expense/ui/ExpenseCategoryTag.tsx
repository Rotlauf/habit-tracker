import type { CategoryId } from "../model/types";
import { getCategoryMeta } from "../lib/category-meta";
import styles from "./ExpenseCategoryTag.module.scss";

type ExpenseCategoryTagProps = {
  categoryId: CategoryId;
};

const ExpenseCategoryTag = ({ categoryId }: ExpenseCategoryTagProps) => {
  const { label, tagVariant } = getCategoryMeta(categoryId);

  return (
    <span className={`${styles.tag} ${styles[`tag_${tagVariant}`]}`}>
      {label}
    </span>
  );
};

export default ExpenseCategoryTag;