import "./NetworkStatus.css";

function NetworkStatus() {
  return (
    <div className="network-status">

      <h3>🌐 Network Status</h3>

      <div className="status-grid">

        <div className="status-card">
          <span className="status-title">🟢 Server</span>
          <h2>Online</h2>
        </div>

        <div className="status-card">
          <span className="status-title">👥 Active Customers</span>
          <h2>3</h2>
        </div>

        <div className="status-card">
          <span className="status-title">📡 Network Health</span>
          <h2>Excellent</h2>
        </div>

        <div className="status-card">
          <span className="status-title">⏱ Uptime</span>
          <h2>99.9%</h2>
        </div>

      </div>

    </div>
  );
}

export default NetworkStatus;