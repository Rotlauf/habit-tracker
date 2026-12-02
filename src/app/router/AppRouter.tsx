import { ExpensesPage } from "@/pages/Expenses";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/expenses" replace />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="*" element={<Navigate to="/expenses" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;