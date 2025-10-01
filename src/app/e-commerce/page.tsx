"use client";
import React, { useState, useCallback, FC } from "react";
// We assume lucide-react is available in the environment
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Settings,
  Users,
  Folder,
  X,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Activity,
} from "lucide-react";
interface KpiCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  iconName: keyof typeof IconMap;
}
interface Task {
  assignee: string;
  tech: string;
  orders: number;
  status: string;
  color: string;
}

interface Product {
  name: string;
  type: string;
  company: string;
  category: string;
}

const IconMap = {
  Bell,
  Settings,
  Search,
  Menu,
  Globe,
  LayoutDashboard,
  Users,
  Folder,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Activity,
};

// --- Local Icon Component (Simulating the external import) ---
const Icon: FC<{ name: keyof typeof IconMap; className: string }> = ({
  name,
  className,
}) => {
  const LucideIcon = IconMap[name];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} />;
};
// New Chart Component ready for Recharts implementation
const KpiCard: FC<KpiCardProps> = ({
  title,
  value,
  change,
  isPositive,
  iconName,
}) => (
  <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex justify-between items-start">
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
      <div className="mt-2 flex items-center text-xs">
        <span
          className={`font-semibold ${
            isPositive
              ? "text-green-600 bg-green-100"
              : "text-red-600 bg-red-100"
          } px-2 py-0.5 rounded-full`}
        >
          {change}
        </span>
        <span className="text-gray-500 ml-2">Since last week</span>
      </div>
    </div>
    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
      <Icon name={iconName} className="w-5 h-5" />
    </div>
  </div>
);
const RevenueChart: FC = () => {
  // NOTE ON RECHARTS/TSX:
  // This environment does not support npm package imports like 'recharts'.
  // To properly use recharts in a standard setup, you would first install the
  // package and its TypeScript types: npm install recharts @types/recharts

  // Then you would import components like this:
  // import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

  // Define the data structure for Recharts
  // interface RevenueData {
  //     name: string; // e.g., 'Jan', 'Feb'
  //     uv: number;   // User Visits
  //     pv: number;   // Page Views (Revenue in this case)
  // }
  // const data: RevenueData[] = [
  //     { name: 'Jan', uv: 4000, pv: 2400 },
  //     { name: 'Feb', uv: 3000, pv: 1398 },
  //     // ... rest of the data
  // ];

  /* // This is how the Recharts implementation would look:
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="pv" stroke="#4f46e5" fill="#4f46e5" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    );
    */

  // --- SVG Placeholder for functional display in this single-file environment ---
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 col-span-12 lg:col-span-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Total Revenue</h3>
        <div className="flex items-center space-x-2 text-sm">
          <button className="text-gray-500 hover:text-indigo-600 px-3 py-1 rounded-lg border border-gray-200">
            Jan
          </button>
          <button className="text-white bg-indigo-600 px-3 py-1 rounded-lg">
            All Time
          </button>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
      <div className="h-64 relative">
        {/* Y-Axis labels */}
        {[4000, 3000, 2000, 1000].map((label, i) => (
          <div
            key={label}
            className="absolute left-0 w-full text-right pr-2 text-xs text-gray-400 border-b border-gray-100"
            style={{ bottom: `${(i + 1) * 20}%`, transform: "translateY(50%)" }}
          >
            {label}
          </div>
        ))}

        {/* SVG Line Chart Mimic (Recharts Fallback) */}
        <svg
          viewBox="0 0 1000 300"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-full"
        >
          <path
            d="M 0 200 C 83 250, 166 150, 250 180 C 333 210, 416 100, 500 120 C 583 140, 666 30, 750 10 C 833 30, 916 120, 1000 100"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            className="opacity-90"
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop
                offset="0%"
                style={{ stopColor: "rgb(99, 102, 241)", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "rgb(79, 70, 229)", stopOpacity: 1 }}
              />
            </linearGradient>
          </defs>
          <path
            d="M 0 200 L 0 300 L 1000 300 L 1000 100 L 916 120 L 833 30 L 750 10 L 666 30 L 583 140 L 500 120 L 416 100 L 333 210 L 250 180 L 166 150 L 83 250 L 0 200 Z"
            fill="url(#areaGradient)"
            className="opacity-30"
          />
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                style={{ stopColor: "rgb(99, 102, 241)", stopOpacity: 0.5 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "rgb(255, 255, 255)", stopOpacity: 0.1 }}
              />
            </linearGradient>
          </defs>
        </svg>
        {/* X-Axis Labels */}
        <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-between text-xs text-gray-500 pt-1 border-t border-gray-200">
          {[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ].map((month) => (
            <span key={month} className="w-1/12 text-center -ml-2">
              {month}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const MapPlaceholder: FC = () => {
  // Mimics the map from the screenshot with US states and city markers
  const CityMarker: FC<{ top: number; left: number; color?: string }> = ({
    top,
    left,
    color = "bg-indigo-600",
  }) => (
    <div
      className={`absolute w-3 h-3 rounded-full ${color} shadow-md border-2 border-white`}
      style={{ top: `${top}%`, left: `${left}%` }}
    ></div>
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 col-span-12 lg:col-span-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Sales by State</h3>
        <div className="flex items-center space-x-2 text-sm">
          <button className="text-gray-500 hover:text-indigo-600 px-3 py-1 rounded-lg border border-gray-200">
            Jan
          </button>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="h-64 bg-gray-50 rounded-lg relative overflow-hidden">
        {/* Simplified US Map Shape using SVG */}
        <svg viewBox="0 0 100 60" className="w-full h-full opacity-30">
          <path
            fill="#e5e7eb"
            d="M 10 30 C 5 20, 10 10, 20 10 L 90 15 C 95 20, 95 40, 85 45 L 20 45 C 15 50, 10 40, 10 30 Z"
            stroke="#d1d5db"
            strokeWidth="0.5"
          />
          <path
            fill="#d1d5db"
            d="M 85 45 L 87 50 L 92 52 L 90 58 L 80 55 L 75 50 Z"
            stroke="#d1d5db"
            strokeWidth="0.5"
          />{" "}
          {/* Florida-like shape */}
        </svg>
        {/* City Markers - Mimicking the blue dots */}
        <CityMarker top={35} left={25} /> {/* West Coast */}
        <CityMarker top={50} left={15} />
        <CityMarker top={45} left={40} /> {/* Central */}
        <CityMarker top={25} left={70} /> {/* East Coast */}
        <CityMarker top={40} left={85} />
        <CityMarker top={55} left={60} />
      </div>

      <input
        type="search"
        placeholder="Search..."
        className="w-full mt-4 p-2 pl-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </div>
  );
};
interface ChartProps {
  className?: string;
}

const SalesRevenueBarChart: FC<ChartProps> = ({ className }) => {
  // Data points for the bar chart placeholder
  const bars: number[] = [40, 65, 50, 75, 55, 80, 45, 70, 50, 60, 85, 40]; // Heights percentage

  return (
    <div
      className={`bg-white p-6 rounded-xl shadow-md border border-gray-100 ${className}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Sales/Revenue</h3>
        <button className="text-gray-500 hover:text-indigo-600">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex justify-between h-64 border-b border-gray-200 pb-2 relative">
        {/* Y-Axis Labels (80, 60, 40) */}
        {[80, 60, 40].map((label, i) => (
          <div
            key={label}
            className="absolute left-0 w-full text-right pr-2 text-xs text-gray-400"
            style={{ bottom: `${(i + 1) * 25}%`, transform: "translateY(50%)" }}
          >
            {label}
          </div>
        ))}

        {/* Bars */}
        {bars.map((height, index) => (
          <div
            key={index}
            className="flex flex-col justify-end w-[6%] h-full mx-[2%]"
          >
            <div
              className="w-full rounded-t-sm bg-indigo-600 transition-all duration-500 ease-out hover:bg-indigo-700"
              style={{ height: `${height}%` }}
            ></div>
          </div>
        ))}
      </div>

      {/* X-Axis Labels (Jan, Feb, ..., Dec) */}
      <div className="flex justify-between text-xs text-gray-500 pt-2">
        {[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ].map((month) => (
          <span key={month} className="w-[6%] text-center">
            {month.substring(0, 3)}
          </span>
        ))}
      </div>
    </div>
  );
};

const TopSellingProducts: FC<ChartProps> = ({ className }) => {
  const products: Product[] = [
    {
      name: "Aurora",
      type: "Dashboard",
      company: "Leschters",
      category: "Real Estate",
    },
    {
      name: "Bender",
      type: "UI Kit",
      company: "Cellophane Transportation",
      category: "Transportation",
    },
    {
      name: "Camelot",
      type: "Dashboard",
      company: "Clemens",
      category: "Insurance",
    },
    {
      name: "Edison",
      type: "UI Kit",
      company: "Affinity Investment Group",
      category: "Finance",
    },
    {
      name: "Fusion",
      type: "Dashboard",
      company: "Konsali",
      category: "Retail",
    },
  ];

  return (
    <div
      className={`bg-white p-6 rounded-xl shadow-md border border-gray-100 ${className}`}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800">
          Top Selling Products
        </h3>
        <button className="text-gray-500 hover:text-indigo-600">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {products.map((p, index) => (
          <div
            key={index}
            className="border-b border-gray-100 pb-3 last:border-b-0"
          >
            <p className="text-sm font-semibold text-gray-800">{p.name}</p>
            <p className="text-xs text-gray-400 mb-2">{p.type}</p>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600 font-medium">{p.company}</span>
              <span className="text-gray-500">{p.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Layout Assembly ---
const ECommerce: FC = () => (
  <div className="p-4 md:p-8 transition-all duration-300 lg:ml-64 pt-20 lg:pt-24  lg:p-6">
    {/* Page Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Ecommerce Dashboard
          </h1>
          <div className="flex space-x-2">
            <button className="hidden sm:inline-block px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50">
              Invite a Friend
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700">
              New Project
            </button>
          </div>
        </div>

    {/* 1. KPI Cards Row */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <KpiCard
        title="Income"
        value="$47.482"
        change="+2.5%"
        isPositive={true}
        iconName="DollarSign"
      />
      <KpiCard
        title="Orders"
        value="2.542"
        change="-1.6%"
        isPositive={false}
        iconName="ShoppingCart"
      />
      <KpiCard
        title="Activity"
        value="16.300"
        change="+4.8%"
        isPositive={true}
        iconName="Activity"
      />
      <KpiCard
        title="Revenue"
        value="$201.120"
        change="+3.3%"
        isPositive={true}
        iconName="TrendingUp"
      />
    </div>

    {/* 2. Charts & Map Row */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <RevenueChart />
      <MapPlaceholder />
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <SalesRevenueBarChart className="xl:col-span-4" />
      <TopSellingProducts className="xl:col-span-8" />
    </div>
  </div>
);
export default ECommerce;
