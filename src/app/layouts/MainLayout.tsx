import { Header } from "@/widgets/header";
import { AppNav } from "@/widgets/app-nav";
import { Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <>
      <Header />
      <div className="container">
        <AppNav />
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;