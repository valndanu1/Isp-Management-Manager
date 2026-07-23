import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCards from "../components/DashboardCards";

function Dashboard() {
  return (
    <DashboardLayout>
      <h1>Dashboard</h1>
      <p>Welcome to NetBridge ISP Manager.</p>

      <DashboardCards />
    </DashboardLayout>
  );
}

export default Dashboard;