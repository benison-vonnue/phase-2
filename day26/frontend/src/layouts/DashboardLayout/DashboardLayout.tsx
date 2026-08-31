import "./DashboardLayout.module.css";
import Header from "../../components/layouts/Header";
import Sidebar from "../../components/layouts/Sidebar";
import { Outlet } from "react-router";

function DashboardLayout() {
  return (
    <>
      <Header />
      <Sidebar />
      <Outlet />
    </>
  );
}

export default DashboardLayout;
