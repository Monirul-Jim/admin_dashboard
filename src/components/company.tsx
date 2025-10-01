interface Company {
  name: string;
  designation: string;
  status: string;
  author: string;
  statusColor: string;
}

export const companyData: Company[] = [
  { name: 'Locators', designation: 'Real Estate', status: '69%', author: 'Vanessa Tucker', statusColor: 'bg-green-100 text-green-700' },
  { name: 'Collephone Transportation', designation: 'Transportation', status: '21%', author: 'William Harris', statusColor: 'bg-red-100 text-red-700' },
  { name: 'Clemens', designation: 'Insurance', status: '52%', author: 'Sharon Lessman', statusColor: 'bg-yellow-100 text-yellow-700' },
  { name: 'Affinity Investment Group', designation: 'Finance', status: '92%', author: 'Vanessa Tucker', statusColor: 'bg-green-100 text-green-700' },
  { name: 'Konall', designation: 'Retail', status: '79%', author: 'Christine Mason', statusColor: 'bg-blue-100 text-blue-700' },
];





interface Stat {
  title: string;
  value: string;
  change: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export const statData: Stat[] = [
  { title: 'Sales', value: '2,382', change: '-3.68%', icon: 'ShoppingBag', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  { title: 'Earnings', value: '$21,300', change: '6.68%', icon: 'DollarSign', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
  { title: 'Visitors', value: '14,212', change: '-12.51%', icon: 'Users', iconBg: 'bg-red-100', iconColor: 'text-red-600' },
  { title: 'Orders', value: '64', change: '2.59%', icon: 'Package', iconBg: 'bg-yellow-100', iconColor: 'text-yellow-600' },
];

interface Project {
  name: string;
  designation: string;
  icon: string;
}

export const projectData: Project[] = [
  { name: 'Project Apollo', designation: 'Web, UI/UX Design', icon: 'Sun' },
  { name: 'Project Bongo', designation: 'Web', icon: 'Rss' },
  { name: 'Project Camry', designation: 'Insurance', icon: 'Car' },
  { name: 'Project Edison', designation: 'Web, UI/UX Design', icon: 'Zap' },
  { name: 'Project Indigo', designation: 'Web, UI/UX Design', icon: 'Cloud' },
];
