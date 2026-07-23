function StatsCards({ customers }) {
  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === "Inactive"
  ).length;

  const revenue = customers.reduce((total, customer) => {
    const amount = Number(
      customer.amount.replace(/[^\d]/g, "")
    );
    return total + amount;
  }, 0);

  return (
    <div className="cards">
      <div className="card">
        <h3>👥 Total Customers</h3>
        <h1>{customers.length}</h1>
      </div>

      <div className="card">
        <h3>🟢 Active Customers</h3>
        <h1>{activeCustomers}</h1>
      </div>

      <div className="card">
        <h3>🔴 Inactive Customers</h3>
        <h1>{inactiveCustomers}</h1>
      </div>

      <div className="card">
        <h3>💰 Revenue</h3>
        <h1>Ksh {revenue.toLocaleString()}</h1>
      </div>
    </div>
  );
}

export default StatsCards;