import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>NetBridge</h2>

      <ul className="sidebar-menu">
  <li>🏠 Dashboard</li>
  <li>👥 Customers</li>
  <li>🌐 Packages</li>
  <li>💳 Payments</li>
  <li>📊 Reports</li>
  <li>⚙️ Settings</li>
  <li>🚪 Logout</li>
</ul>

    </aside>
  );
}

export default Sidebar;