"use client";
import { useState } from "react";
import { StatCard } from "@/components/StatCard/StatCard";
import { statData } from "@/components/company";
import Card from "@/components/utils/Card";
import LatestProjectsTable from "@/components/LatestProjectsTable/LatestProjectsTable";
import BrowserUsageCard from "@/components/BrowserUsageCard/BrowserUsageCard";
import CalendarComponent from "@/components/CalendarComponent/CalendarComponent";
import { RecentMovementChart } from "@/components/BarChartComponent/RecentMovementChart";
import { MonthlyCharts } from "@/components/BarChartComponent/MonthlyChart";
import { RealTimeChart } from "@/components/BarChartComponent/RealTimeChart";
import { X, FileText, Calendar, User } from "lucide-react";

const Home: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Sidebar Overlay for Mobile */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 lg:hidden ${
          isSidebarOpen ? "opacity-50 visible z-40" : "opacity-0 invisible"
        }`}
        onClick={toggleSidebar}
      ></div>

{isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8 relative">
      <button
        onClick={toggleModal}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <X size={24} />
      </button>

      <h2 className="text-2xl font-bold mb-6">Create New Project</h2>

      <form className="space-y-5">
        <div className="relative">
          <input
            type="text"
            placeholder="Project Name"
            className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-lg"
          />
          <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Owner"
            className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-lg"
          />
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
        </div>

        <div className="relative">
          <input
            type="date"
            placeholder="Start Date"
            className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-lg"
          />
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-lg"
        >
          Create Project
        </button>
      </form>
    </div>
  </div>
)}


      {/* Main Content */}
      <main className="transition-all duration-300 lg:ml-64 pt-20 lg:pt-24 p-4 lg:p-6">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Analytics Dashboard
          </h1>
          <div className="flex space-x-2">
            <button className="hidden sm:inline-block px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50">
              Invite a Friend
            </button>
            <button
              onClick={toggleModal}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700"
            >
              New Project
            </button>
          </div>
        </div>

        {/* 1. Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {statData.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* 2. Charts + Calendar + Real-time */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-6">
          <Card className="lg:col-span-2 xl:col-span-3">
            <h3 className="text-xl font-semibold mb-4">Recent Movement</h3>
            <RecentMovementChart />
          </Card>

          <CalendarComponent />

          <Card className="hidden xl:block xl:col-span-1">
            <h3 className="text-xl font-semibold mb-4">Real-Time</h3>
            <div className="h-64 flex items-center justify-center bg-gray-200 rounded-lg">
              <RealTimeChart />
            </div>
          </Card>
        </div>

        {/* 3. Tables + Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-3 space-y-6">
            <LatestProjectsTable />
            <BrowserUsageCard />
          </div>

          <Card className="lg:col-span-1">
            <h3 className="text-xl font-semibold mb-4">Monthly Sales</h3>
            <MonthlyCharts />
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="lg:ml-64 p-4 text-center text-sm text-gray-500 border-t bg-white">
        <p>
          AdminKit &copy; 2025 |{" "}
          <a href="#" className="hover:text-indigo-600">
            Support
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-indigo-600">
            Help Center
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Home;
