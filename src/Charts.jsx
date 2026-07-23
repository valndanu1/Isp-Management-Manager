import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const barData = [
  { package: "10 Mbps", customers: 12 },
  { package: "20 Mbps", customers: 8 },
  { package: "30 Mbps", customers: 5 },
];

const pieData = [
  { name: "Active", value: 2 },
  { name: "Inactive", value: 1 },
];

const COLORS = ["#22c55e", "#ef4444"];

function Charts() {
  return (
    <div className="charts-container">

      <div className="chart-card">
        <h3>Customers Per Package</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="package" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="customers" fill="#2563eb" radius={[8,8,0,0]} />
          </BarChart>
        </ResponsiveContainer>

      </div>

      <div className="chart-card">
        <h3>Customer Status</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={90}
              label
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Charts;
