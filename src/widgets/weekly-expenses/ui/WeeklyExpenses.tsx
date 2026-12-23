import {
  expenseStore,
  formatExpenseAmount,
  getWeeklyExpensesSummary,
} from "@/entities/expense";
import { StatCard } from "@/shared/ui/stat-card";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./WeeklyExpenses.module.scss";

export const WeeklyExpenses = observer(() => {
  useEffect(() => {
    expenseStore.ensureLoaded();
  }, []);

  const { total, changePercent } = getWeeklyExpensesSummary(expenseStore.items);

  return (
    <StatCard title="Расходы за неделю">
      {expenseStore.isLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <>
          <StatCard.Value>{formatExpenseAmount(total)}</StatCard.Value>
          <StatCard.Sub>
            {changePercent === null ? (
              "Нет трат за прошлую неделю"
            ) : (
              <>
                <span
                  className={
                    changePercent > 0 ? styles.trendUp : styles.trendDown
                  }
                >
                  {changePercent > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}{" "}
                  {Math.abs(changePercent)}%
                </span>{" "}
                vs прошлая неделя
              </>
            )}
          </StatCard.Sub>
        </>
      )}
    </StatCard>
  );
});
