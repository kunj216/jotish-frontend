import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function BarGraph() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || state.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        No data available
      </div>
    );
  }

  // Convert salary "$320,800" → 320800
  const formattedData = state.slice(0, 10).map((item) => ({
    name: item.name,
    salary: parseInt(item.salary.replace(/[$,]/g, "")),
  }));

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-indigo-600 font-semibold"
        >
          ← Back
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Top 10 Employee Salaries
        </h2>

        <div className="h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={formattedData}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 120, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={150} />
              <Tooltip />
              <Bar dataKey="salary" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
