"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const recentMovementData = [
  { month: "Jan", sales: 1200 },
  { month: "Feb", sales: 1500 },
  { month: "Mar", sales: 1000 },
  { month: "Apr", sales: 1800 },
  { month: "May", sales: 2500 },
  { month: "Jun", sales: 2200 },
  { month: "Jul", sales: 3100 },
  { month: "Aug", sales: 2800 },
  { month: "Sep", sales: 3500 },
  { month: "Oct", sales: 4200 },
  { month: "Nov", sales: 3900 },
  { month: "Dec", sales: 4500 },
];

export function RecentMovementChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <AreaChart data={recentMovementData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#6366F1"
            fill="rgba(99,102,241,0.3)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
