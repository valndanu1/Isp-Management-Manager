function CustomerForm({
  showForm,
  name,
  setName,
  packageName,
  setPackageName,
  amount,
  setAmount,
  status,
  setStatus,
  addCustomer,
}) {
  if (!showForm) return null;

  return (
    <div className="customer-form">
      <input
        type="text"
        placeholder="Customer Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Package"
        value={packageName}
        onChange={(e) => setPackageName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <button onClick={addCustomer}>
        Save Customer
      </button>
    </div>
  );
}

export default CustomerForm;