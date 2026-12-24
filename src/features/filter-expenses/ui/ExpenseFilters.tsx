import { DatePicker, Input, Select } from "antd";
import styles from "./ExpenseFilters.module.scss";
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
          onChange={(range) =>
            onChange({
              ...value,
              period:
                range?.[0] && range[1]
                  ? [
                      range[0].format("YYYY-MM-DD"),
                      range[1].format("YYYY-MM-DD"),
                    ]
                  : null,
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
