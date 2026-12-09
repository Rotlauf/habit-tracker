import { DashbordPage } from "@/pages/Dashbord";
import { ExpensesPage } from "@/pages/Expenses";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const AppRouter = () => (
  <BrowserRouter
    basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}
  >
    <Routes>
      <Route path="/" element={<Navigate to="/expenses" replace />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="/dashbord" element={<DashbordPage />} />
      <Route path="*" element={<Navigate to="/expenses" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
