import "./DashboardLayout.css";
import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  return (
    <>
      <Sidebar />

      <main className="dashboard-content">
        {children}
      </main>
    </>
  );
}

export default DashboardLayout;