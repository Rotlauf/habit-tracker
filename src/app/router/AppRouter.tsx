import MainLayout from "@/app/layouts/MainLayout";
import { DashbordPage } from "@/pages/Dashbord";
import { ExpensesPage } from "@/pages/Expenses";
import { HabitsPage } from "@/pages/Habits/indes";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const AppRouter = () => (
  <BrowserRouter
    basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}
  >
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashbord" replace />} />
        <Route path="/dashbord" element={<DashbordPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/habits" element={<HabitsPage />} />
        <Route path="*" element={<Navigate to="/dashbord" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
