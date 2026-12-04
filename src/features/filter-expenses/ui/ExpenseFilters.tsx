import { DatePicker, Input, Select } from "antd";
import styles from "./styles.module.scss";
import {
  EXPENSE_CATEGORIES,
  type ExpenseFiltersType,
} from "@/entities/expense";

type ExpenseFiltersProps = {
  value: ExpenseFiltersType;
  onChange: (value: ExpenseFiltersType) => void;
};

export const ExpenseFilters = ({ value, onChange }: ExpenseFiltersProps) => {
  return (
    <div className={styles.filters}>
      <div>
        <DatePicker.RangePicker
          placeholder={["Начало", "Конец"]}
          onChange={(v) =>
            onChange({
              ...value,
              period: v as unknown as [Date, Date],
            })
          }
        />
      </div>
      <div>
        <Select
          placeholder="Категория"
          allowClear
          options={EXPENSE_CATEGORIES.map((category) => ({
            label: category.label,
            value: category.id,
          }))}
          onChange={(v) => onChange({ ...value, categoryId: v })}
          style={{ minWidth: 192 }}
        />
      </div>
      <div>
        <Input.Search
          placeholder="Поиск по описанию"
          allowClear
          onSearch={(v) => onChange({ ...value, query: v })}
          style={{ minWidth: 312 }}
        />
      </div>
    </div>
  );
};
