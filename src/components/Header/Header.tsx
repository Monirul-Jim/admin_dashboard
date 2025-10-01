'use client';

import React, { useState } from 'react';
import { 
  Menu, Search, Bell, ChevronDown, Globe, LayoutDashboard, Settings, Users, Folder, X 
} from 'lucide-react';

// --- Icon mapping ---
interface IconProps {
  name: string;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, className }) => {
  const Icons: Record<string, React.ElementType> = {
    Bell, Settings, Search, Menu, Globe, LayoutDashboard, Users, Folder
  };
  const LucideIcon = Icons[name];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} />;
};

// --- Dropdown Item ---
interface DropdownItemProps {
  title: string;
  subtitle?: string;
}

const DropdownItem: React.FC<DropdownItemProps> = ({ title, subtitle }) => (
  <div className="py-2 px-3 hover:bg-indigo-50 rounded-lg transition duration-150 cursor-pointer w-full text-left">
    <p className="text-sm font-semibold text-gray-800">{title}</p>
    {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
  </div>
);

// --- Mega Menu Content ---
const MegaMenuContent: React.FC = () => (
  <div className="p-4 grid grid-cols-3 gap-x-6 gap-y-2 w-[40rem] text-sm">
    <div>
      <h4 className="text-xs font-semibold uppercase text-indigo-600 mb-3">UI Elements</h4>
      {['Alerts','Buttons','Cards','Carousel','General','Grid','Modals','Tabs','Typography'].map(item => (
        <DropdownItem key={item} title={item} />
      ))}
    </div>
    <div>
      <h4 className="text-xs font-semibold uppercase text-indigo-600 mb-3">Forms</h4>
      {['Layouts','Basic Inputs','Input Groups','Advanced Inputs','Editors','Validation','Wizard'].map(item => (
        <DropdownItem key={item} title={item} />
      ))}
    </div>
    <div>
      <h4 className="text-xs font-semibold uppercase text-indigo-600 mb-3">Tables</h4>
      {['Basic Tables','Responsive Table','Table with Buttons','Column Search','Multi Selection','Ajax Sourced Data'].map(item => (
        <DropdownItem key={item} title={item} />
      ))}
    </div>
  </div>
);

// --- Resources Content ---
const ResourcesContent: React.FC = () => (
  <div className="p-2 w-48">
    <DropdownItem title="Documentation" subtitle="API and guides" />
    <DropdownItem title="Support" subtitle="Get help now" />
    <DropdownItem title="Blog" subtitle="Latest updates" />
  </div>
);

// --- Dropdown Wrapper ---
interface DropdownProps {
  title: string;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  content: React.ReactNode;
}

const Dropdown: React.FC<DropdownProps> = ({ title, isOpen, setIsOpen, content }) => (
  <div className="relative h-full flex items-center">
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="flex items-center h-full px-4 text-gray-700 font-medium text-sm hover:bg-gray-50 transition duration-150"
    >
      {title}
      <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
    </button>

    {isOpen && (
      <div
        className={`
          absolute top-full mt-0.5 bg-white shadow-2xl rounded-xl border border-gray-100 z-50 animate-in fade-in slide-in-from-top-1
          ${title === 'Mega Menu' ? 'left-1/2 transform -translate-x-1/2' : 'left-0'}
        `}
      >
        {content}
      </div>
    )}
  </div>
);

// --- Header Component ---
interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-white border-b border-gray-200 z-50 transition-all duration-300">
      <div className="flex items-center justify-between h-full px-4 md:px-6">

        {/* Left: Sidebar toggle + search */}
        <div className="flex items-center space-x-4">
          <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-gray-100 transition duration-150">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          <div className="relative hidden md:flex items-center w-64">
            <input
              type="search"
              placeholder="Search..."
              className="w-full py-2 pr-4 pl-10 text-sm border border-gray-200 focus:border-indigo-500 rounded-lg focus:outline-none transition duration-150"
            />
            <Search className="absolute left-3 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Center: Mega Menu + Resources */}
        <div className="hidden lg:flex items-center h-full space-x-1">
          <Dropdown
            title="Mega Menu"
            isOpen={isMegaMenuOpen}
            setIsOpen={setIsMegaMenuOpen}
            content={<MegaMenuContent />}
          />
          <Dropdown
            title="Resources"
            isOpen={isResourcesOpen}
            setIsOpen={setIsResourcesOpen}
            content={<ResourcesContent />}
          />
        </div>

        {/* Right: Icons + profile */}
        <div className="flex items-center space-x-2 sm:space-x-3">

          {/* Mobile search button */}
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden text-gray-600 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-100 transition duration-150"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Notification */}
          <button className="text-gray-600 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-100 transition duration-150 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Language selector */}
          <button className="flex items-center text-gray-600 hover:text-indigo-600 p-2 rounded-lg hover:bg-gray-100 transition duration-150 space-x-1">
            <div className="h-4 w-5 flex items-center justify-center bg-gray-200 rounded-sm text-xs border border-gray-400" style={{lineHeight: 1}}>🇺🇸</div> 
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>

          {/* Profile avatar */}
          <div className="cursor-pointer p-0.5 rounded-full hover:bg-gray-100 transition duration-150">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=80&h=80"
              alt="User Profile"
              className="w-8 h-8 rounded-full object-cover border-2 border-transparent hover:border-indigo-500 transition duration-150"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src='https://placehold.co/32x32/1D4ED8/FFFFFF?text=JS' }}
            />
          </div>
        </div>

        {/* Mobile search overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 bg-white z-50 p-4 transition-all duration-300">
            <div className="flex items-center space-x-3">
              <div className="relative flex-grow">
                <input
                  type="search"
                  placeholder="Search..."
                  autoFocus
                  className="w-full py-2 pr-4 pl-10 text-base border-b-2 border-gray-300 focus:border-indigo-500 focus:outline-none"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <button onClick={() => setIsSearchOpen(false)}>
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
