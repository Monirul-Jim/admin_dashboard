import Card, { Icon } from "../utils/Card";

interface Stat {
  title: string;
  value: string;
  change: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}
export const StatCard: React.FC<Stat> = ({ title, value, change, icon, iconBg, iconColor }) => (
  <Card className="flex justify-between items-center h-full">
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-1">{value}</h2>
      <p className={`text-xs mt-1 ${change.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
        {change} Since last week
      </p>
    </div>
    <div className={`p-3 rounded-xl ${iconBg} ${iconColor}`}>
      <Icon name={icon} className="w-6 h-6" />
    </div>
  </Card>
);