import { MainLayout } from "@/app/layouts/MainLayout";
import { DashboardPage } from "@/pages/Dashboard";
import { ExpensesPage } from "@/pages/Expenses";
import { HabitsPage } from "@/pages/Habits";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

export const AppRouter = () => (
  <BrowserRouter
    basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}
  >
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/habits" element={<HabitsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
