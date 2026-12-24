import {
  expenseStore,
  formatExpenseAmount,
  getWeeklyExpensesSummary,
} from "@/entities/expense";
import { StatCard, StatCardSub, StatCardValue } from "@/shared/ui/stat-card";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { message, Skeleton } from "antd";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import styles from "./WeeklyExpenses.module.scss";

export const WeeklyExpenses = observer(() => {
  useEffect(() => {
    expenseStore
      .ensureLoaded()
      .catch(() => message.error("Не удалось загрузить траты"));
  }, []);

  const { total, changePercent } = getWeeklyExpensesSummary(expenseStore.items);

  return (
    <StatCard title="Расходы за неделю">
      {expenseStore.isLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : (
        <>
          <StatCardValue>{formatExpenseAmount(total)}</StatCardValue>
          <StatCardSub>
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
          </StatCardSub>
        </>
      )}
    </StatCard>
  );
});
