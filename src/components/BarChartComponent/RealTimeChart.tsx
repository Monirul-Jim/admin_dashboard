"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Card from "../utils/Card";

interface DataPoint {
  time: string;
  value: number;
}

export function RealTimeChart() {
  const [data, setData] = useState<DataPoint[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const now = new Date();
        const newPoint: DataPoint = {
          time: now.toLocaleTimeString("en-US", {
            minute: "2-digit",
            second: "2-digit",
          }),
          value: Math.floor(50 + Math.random() * 50), // random value 50–100
        };
        // keep last 15 points only
        return [...prev.slice(-14), newPoint];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="hidden xl:block xl:col-span-1">
      <div>
        <h3 className="text-xl font-semibold mb-4">Real-Time</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 120]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366F1"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
