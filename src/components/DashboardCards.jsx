import "./Dashboard.css";

function Dashboard() {
  return (
    <main className="dashboard">
      <h1>Dashboard</h1>
      <h2>Welcome to NetBridge</h2>

      <div className="cards">
        <div className="card">
          <h3>Active Users</h3>
          <p>95</p>
        </div>

        <div className="card">
          <h3>Inactive Users</h3>
          <p>25</p>
        </div>

        <div className="card">
          <h3>Total Users</h3>
          <p>120</p>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;