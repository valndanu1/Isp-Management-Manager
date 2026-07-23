import "./QuickActions.css";

function QuickActions() {
  return (
    <div className="quick-actions">
      <h3>⚡ Quick Actions</h3>

      <div className="action-grid">

        <div className="action-card">
          <div className="action-icon">👥</div>
          <h4>Add Customer</h4>
          <p>Create a new customer account.</p>
        </div>

        <div className="action-card">
          <div className="action-icon">💳</div>
          <h4>Record Payment</h4>
          <p>Update customer payment records.</p>
        </div>

        <div className="action-card">
          <div className="action-icon">📄</div>
          <h4>Generate Report</h4>
          <p>Download monthly reports.</p>
        </div>

        <div className="action-card">
          <div className="action-icon">📦</div>
          <h4>Packages</h4>
          <p>Manage internet packages.</p>
        </div>

      </div>
    </div>
  );
}

export default QuickActions;