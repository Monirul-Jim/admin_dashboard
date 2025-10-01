'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'J', sales: 65 },
  { month: 'F', sales: 59 },
  { month: 'M', sales: 80 },
  { month: 'A', sales: 81 },
  { month: 'M', sales: 56 },
  { month: 'J', sales: 55 },
  { month: 'J', sales: 40 },
  { month: 'A', sales: 60 },
  { month: 'S', sales: 75 },
  { month: 'O', sales: 85 },
  { month: 'N', sales: 90 },
  { month: 'D', sales: 95 },
];

export const MonthlyCharts = () => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} horizontal={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip />
          <Bar 
            dataKey="sales" 
            fill="#6366F1" 
            radius={[4, 4, 0, 0]} 
            barSize={20} 
            background={{ fill: '#E5E7EB' }} // Tailwind gray-200
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
