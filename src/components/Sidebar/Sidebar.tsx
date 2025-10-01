'use client';

import { useState } from "react";
import { Icon } from "../utils/Card";
import { ChevronRight, ChevronDown } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

interface NavItem {
  label: string;
  icon: string;
  link?: string;
  children?: NavItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>('Dashboards');

  const navItems: NavItem[] = [
    { label: 'Home', icon: 'Dashboard', link: '/' },
    {
      label: 'Dashboards',
      icon: 'LayoutDashboard',
      children: [
        { label: 'Analytics', icon: 'LayoutDashboard', link: '#' },
        { label: 'Ecommerce', icon: 'Folder', link: '/e-commerce' },
        { label: 'Crypto', icon: 'Users', link: '/crypto' },
      ]
    },
    {
      label: 'Pages',
      icon: 'Folder',
      children: [
        { label: 'Settings', icon: 'Settings', link: '#' },
        { label: 'Project', icon: 'Folder', link: '#' },
        { label: 'Client', icon: 'Users', link: '#' },
        { label: 'Order', icon: 'Folder', link: '#' },
        { label: 'Pricing', icon: 'Folder', link: '#' },
      ]
    },
    { label: 'Profiles', icon: 'Users', link: '#' },
    { label: 'Invoice', icon: 'Folder', link: '#' },
    { label: 'Tasks', icon: 'Folder', link: '#' },
    { label: 'Calendar', icon: 'Folder', link: '#' },
    { label: 'Auth', icon: 'Folder', link: '#' },
  ];

  const miscItems = [
    { label: 'Sign In', icon: 'Folder', link: '#' },
    { label: 'Sign Up', icon: 'Folder', link: '#' },
    { label: 'Reset Password', icon: 'Folder', link: '#' },
  ];

  const toggleMenu = (label: string) => {
    setActiveMenu(prev => (prev === label ? null : label));
  };

  return (
    <div
      className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white flex flex-col transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        <h1 className="text-xl font-bold">AdminKit <span className="text-sm font-normal text-gray-400">Pro</span></h1>
        <button onClick={toggleSidebar} className="lg:hidden p-1 rounded hover:bg-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      {/* Profile */}
      <div className="p-4 border-b border-gray-700 flex items-center space-x-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold">CH</div>
        <div>
          <p className="font-semibold text-sm">Charles Hall</p>
          <p className="text-xs text-gray-400">Designer</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto">
        {navItems.map(item => (
          <div key={item.label} className="mb-1">
            <div
              onClick={() => item.children ? toggleMenu(item.label) : setActiveMenu(item.label)}
              className={`flex items-center justify-between p-3 mx-2 rounded-lg transition-colors duration-200 cursor-pointer
                ${activeMenu === item.label ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700 text-gray-200'}
                ${item.children ? 'border-b border-gray-700' : ''}`} // Line under parent if it has children
            >
              <div className="flex items-center">
                <Icon name={item.icon} className="w-5 h-5 mr-3" />
                {item.label}
              </div>

              {item.children && (
                activeMenu === item.label ? 
                  <ChevronDown className="w-4 h-4 text-gray-200" /> : 
                  <ChevronRight className="w-4 h-4 text-gray-200" />
              )}
            </div>

            {/* Sub-menu */}
            {item.children && activeMenu === item.label && (
              <div className="ml-6 mt-1 space-y-1">
                {item.children.map(child => (
                  <a
                    key={child.label}
                    href={child.link}
                    className="flex items-center p-2 rounded-lg hover:bg-gray-700 text-gray-200 text-sm"
                  >
                    <Icon name={child.icon} className="w-4 h-4 mr-2" />
                    {child.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Components Section */}
        <div className="p-4 text-xs font-semibold uppercase text-gray-400 mt-4">Components</div>
        {['Elements', 'Forms', 'Tables', 'Icons'].map(item => (
          <a key={item} href="#" className="flex items-center p-3 mx-2 rounded-lg hover:bg-gray-700 text-gray-200">
            <span className="mr-3 w-5 h-5 text-center">{item[0]}</span>
            {item}
          </a>
        ))}
      </nav>

      {/* Auth */}
      <div className="p-4 mt-auto border-t border-gray-700">
        <div className="text-xs font-semibold uppercase text-gray-400 mb-2">Auth</div>
        {miscItems.map(item => (
          <a key={item.label} href={item.link} className="block text-sm text-gray-400 hover:text-white mb-1">
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
