import { Empty, Skeleton, Table } from "antd";
import type { Expense } from "@/entities/expense";
import { createExpensesTableColumns } from "./expense-table-columns";
import { ExpenseTotal } from "@/entities/expense";
import { sumOf } from "@/entities/expense/lib/sumOf";
import { EXPENSES_TABLE_PAGE_SIZE } from "../lib/consts";

export type ExpensesTableProps = {
  expenses: Expense[];
  loading?: boolean;
  withPagination?: boolean;
};

const ExpensesTable = ({
  expenses,
  loading,
  withPagination = true,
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
            showHeader={true}
            dataSource={expenses}
            columns={createExpensesTableColumns()}
            scroll={{ x: true }}
            pagination={
              withPagination
                ? { pageSize: EXPENSES_TABLE_PAGE_SIZE, showSizeChanger: false }
                : false
            }
          />
          <ExpenseTotal amount={sumOf(expenses)} />
        </>
      )}
    </>
  );
};
export default ExpensesTable;
