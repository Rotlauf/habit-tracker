import { Empty, Skeleton, Table } from "antd";
import type { Expense } from "@/entities/expense";
import { createExpensesTableColumns } from "./expense-table-columns";
import { ExpenseTotal } from "@/entities/expense";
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
  return (
    <>
      {loading ? (
        <Skeleton active paragraph={{ rows: 5 }} />
      ) : expenses.length === 0 ? (
        <Empty description="Нет трат по заданным фильтрам" />
      ) : (
        <>
          <Table<Expense>
            rowKey="id"
            loading={loading}
            showHeader={showHeader}
            dataSource={expenses}
            columns={createExpensesTableColumns({ onEdit, onRemove })}
            scroll={{ x: true }}
            pagination={{ pageSize: 10, showSizeChanger: false }}
          />
          <ExpenseTotal amount={sumOf(expenses)} />
        </>
      )}
    </>
  );
};
export default ExpensesTable;
