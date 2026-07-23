import "./RecentPayments.css";

function RecentPayments() {
  const payments = [
    {
      name: "John Mwangi",
      amount: "Ksh 2,000",
      date: "Today",
    },
    {
      name: "Mary Wambui",
      amount: "Ksh 3,500",
      date: "Yesterday",
    },
    {
      name: "Kevin Otieno",
      amount: "Ksh 5,000",
      date: "2 Days Ago",
    },
  ];

  return (
    <div className="payments-card">
      <h3>💳 Recent Payments</h3>

      {payments.map((payment, index) => (
        <div className="payment-item" key={index}>
          <div>
            <strong>{payment.name}</strong>
            <p>{payment.date}</p>
          </div>

          <span>{payment.amount}</span>
        </div>
      ))}
    </div>
  );
}

export default RecentPayments;