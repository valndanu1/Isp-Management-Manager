function CustomerTable({ customers, onDelete, onEdit }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Package</th>
          <th>Status</th>
          <th>Amount</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {customers.map((customer) => (
          <tr key={customer.id}>
            <td>{customer.name}</td>
            <td>{customer.package}</td>

            <td
              className={
                customer.status === "Active"
                  ? "active"
                  : "inactive"
              }
            >
              {customer.status}
            </td>

            <td>{customer.amount}</td>

            <td>
              <button
                className="edit-btn"
                onClick={() => onEdit(customer)}
              >
                ✏ Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDelete(customer.id)}
              >
                🗑 Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CustomerTable;