import { Header } from "@/widgets/header";
import styles from "./DashbordPage.module.scss";
import { RecentExpensesTable } from "@/widgets/recent-expenses";

export const DashbordPage = () => {
  return (
    <div className={styles.dashbord}>
      <Header />
      <div className="container">
        <div className={styles.dashbordContent}>
          <RecentExpensesTable />
        </div>
      </div>
    </div>
  );
};
