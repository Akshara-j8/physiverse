"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import Heatmap from "components/Heatmap";

export default function Dashboard() {
  const data = [
    { day: "Mon", score: 3 },
    { day: "Tue", score: 5 },
    { day: "Wed", score: 2 },
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl">🔥 12 Day Streak</div>
        <div className="bg-slate-800 p-6 rounded-xl">Solved: 42</div>
        <div className="bg-slate-800 p-6 rounded-xl">Accuracy: 85%</div>
      </div>

      <LineChart width={600} height={300} data={data}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="score" stroke="#22d3ee" />
      </LineChart>

      <Heatmap />
    </div>
  );
}
