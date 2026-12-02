import {
  DatePicker,
  Empty,
  Input,
  Select,
  Skeleton,
  Table,
  Typography,
} from "antd";
import type { Expense, Filters } from "@/entities/expense";
import { EXPENSE_CATEGORIES } from "@/entities/expense";
import { createExpensesTableColumns } from "./expense-table-columns";
import styles from "./ExpensesTable.module.scss";
import { useMemo, useState } from "react";
import { formatExpenseAmount } from "@/entities/expense/lib/format";
import { expenseStore } from "@/entities/expense/model/store";
import { sumOf } from "@/entities/expense/lib/sumOf";

export type ExpensesTableProps = {
  expenses: Expense[];
  loading?: boolean;
  showHeader?: boolean;
  onEdit?: (expense: Expense) => void;
  onRemove?: (id: string) => void;
};

const ExpensesTable = ({
  expenses,
  loading,
  showHeader = true,
  onEdit,
  onRemove,
}: ExpensesTableProps) => {
  const [filters, setFilters] = useState<Filters>({
    period: null,
    categoryId: undefined,
    query: undefined,
  });

  const filtered = useMemo(() => expenseStore.getFiltered(filters), [filters, expenses]);

  console.log(filtered);

  return (
    <>
      <div className={styles.filters}>
        <div className={styles.filterItem}>
          <DatePicker.RangePicker
            onChange={(value) =>
              setFilters({
                ...filters,
                period: value as unknown as [Date, Date],
              })
            }
          />
        </div>
        <div className={styles.filterItem}>
          <Select
            placeholder="Категория"
            allowClear
            options={EXPENSE_CATEGORIES.map((category) => ({
              label: category.label,
              value: category.id,
            }))}
            onChange={(value) => setFilters({ ...filters, categoryId: value })}
            style={{ minWidth: 192 }}
          />
        </div>
        <div className={styles.filterItem}>
          <Input.Search
            placeholder="Поиск по описанию"
            allowClear
            onSearch={(value) => setFilters({ ...filters, query: value })}
            style={{ minWidth: 312 }}
          />
        </div>
      </div>
      {loading ? (
        <Skeleton active paragraph={{ rows: 5 }} />
      ) : filtered.length === 0 ? (
        <Empty description="Нет трат по заданным фильтрам" />
      ) : (
        <Table<Expense>
          rowKey="id"
          loading={loading}
          showHeader={showHeader}
          dataSource={filtered}
          columns={createExpensesTableColumns({ onEdit, onRemove })}
          scroll={{ x: true }}
          pagination={{ pageSize: 10, showSizeChanger: false }}
        />
      )}
      <Typography.Text strong className={styles.total}>
        Итого за период: {formatExpenseAmount(sumOf(filtered))}
      </Typography.Text>
    </>
  );
};
export default ExpensesTable;
