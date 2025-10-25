import { useEffect, useState } from "react";
import { getOrders } from "../services/api";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Analytics() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function fetchOrders() {
      const { data: orders } = await getOrders();
      const summary = [
        { name: "Delivered", value: orders.filter(o => o.status === "Delivered").length },
        { name: "Pending", value: orders.filter(o => o.status === "Pending").length },
        { name: "Cancelled", value: orders.filter(o => o.status === "Cancelled").length },
      ];
      setChartData(summary);
    }
    fetchOrders();
  }, []);

  const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Sales Analytics</h1>
      <div className="bg-white shadow rounded p-6 flex justify-center">
        <PieChart width={400} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}
