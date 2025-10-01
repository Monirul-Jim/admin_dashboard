'use client';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../utils/Card';

interface BrowserUsage {
  name: string;
  percentage: string;
  count: number;
  color: string;
}

const browserUsage: BrowserUsage[] = [
  { name: 'Chrome', percentage: '43%', count: 4301, color: '#3B82F6' },
  { name: 'Firefox', percentage: '29%', count: 2984, color: '#EF4444' },
  { name: 'Edge', percentage: '16%', count: 1689, color: '#10B981' },
  { name: 'Other', percentage: '', count: 3251, color: '#9CA3AF' },
];

// Map to Recharts-compatible data
const pieData = browserUsage.map(b => ({
  name: b.name,
  value: b.count,
  color: b.color,
}));

export const DonutChartComponent: React.FC<{ data: BrowserUsage[] }> = ({ data }) => {
  const chartData = data.map(b => ({ name: b.name, value: b.count, color: b.color }));

  return (
    <div className="h-48 w-48 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}      // <-- now uses {name, value} format
            dataKey="value"
            nameKey="name"
            innerRadius="70%"
            outerRadius="100%"
            paddingAngle={3}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// Browser Usage Card
const BrowserUsageCard: React.FC = () => (
  <Card className="col-span-1">
    <h3 className="text-xl font-semibold mb-4">Browser Usage</h3>

    <div className="flex justify-center mb-6">
      <DonutChartComponent data={browserUsage} />
    </div>

    <div className="space-y-3">
      {browserUsage.map((browser, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex items-center">
            <div
              className="w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: browser.color }}
            ></div>
            <p className="text-sm text-gray-600">{browser.name}</p>
          </div>
          <p className="text-sm font-medium text-gray-800">{browser.count}</p>
        </div>
      ))}
    </div>
  </Card>
);

export default BrowserUsageCard;
