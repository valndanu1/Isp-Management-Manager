
import RecentPayments from "./RecentPayments";
import NetworkStatus from "./NetworkStatus";
import QuickActions from "./QuickActions";
import { useState } from "react";
import "./Dashboard.css";
import StatsCards from "./StatsCards";
import CustomerForm from "./CustomerForm";
import CustomerTable from "./CustomerTable";

function Dashboard() {
  // Customer Data
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "John Mwangi",
      package: "10 Mbps",
      status: "Active",
      amount: "Ksh 2,000",
    },
    {
      id: 2,
      name: "Mary Wambui",
      package: "20 Mbps",
      status: "Inactive",
      amount: "Ksh 3,500",
    },
    {
      id: 3,
      name: "Kevin Otieno",
      package: "30 Mbps",
      status: "Active",
      amount: "Ksh 5,000",
    },
  ]);

  // Form State
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [packageName, setPackageName] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Active");

  const [search, setSearch] = useState("");

  // Add Customer
  const addCustomer = () => {
    if (!name || !packageName || !amount) {
      alert("Please fill in all fields.");
      return;
    }

    const newCustomer = {
      id: Date.now(),
      name,
      package: packageName,
      status,
      amount,
    };

    setCustomers([...customers, newCustomer]);

    // Clear Form
    setName("");
    setPackageName("");
    setAmount("");
    setStatus("Active");

    setShowForm(false);
  };

  // Delete Customer
  const deleteCustomer = (id) => {
    setCustomers(customers.filter((customer) => customer.id !== id));
  };

  // Edit Customer
  const editCustomer = (customer) => {
    setName(customer.name);
    setPackageName(customer.package);
    setAmount(customer.amount);
    setStatus(customer.status);

    setShowForm(true);
  };

  // Search Filter
  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase())
  );

return (
  <div className="dashboard">

    {/* Welcome Banner */}
    <div className="welcome-banner">
      <div>
        <h2>Welcome back, Valerie 👋</h2>
        <p>Manage customers, payments, and internet packages with ease.</p>
      </div>

      <button className="banner-btn">
        View Reports
      </button>
    </div>

    {/* Statistics */}
    <StatsCards customers={customers} />
    <QuickActions />
<NetworkStatus />
<RecentPayments />
      {/* Customer Section */}
      <div className="table-container">

        <div className="table-header">
          <h2>Recent Customers</h2>

          <div className="table-actions">
            <input
              type="text"
              className="search-box"
              placeholder="Search customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? "Close Form" : "+ Add Customer"}
            </button>
          </div>
        </div>

        <CustomerForm
          showForm={showForm}
          name={name}
          setName={setName}
          packageName={packageName}
          setPackageName={setPackageName}
          amount={amount}
          setAmount={setAmount}
          status={status}
          setStatus={setStatus}
          addCustomer={addCustomer}
        />

        <CustomerTable
          customers={filteredCustomers}
          onDelete={deleteCustomer}
          onEdit={editCustomer}
        />
        

      </div>
    </div>
  );
}

export default Dashboard;
