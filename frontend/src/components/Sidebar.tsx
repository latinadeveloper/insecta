import React from "react";
import { Link } from "react-router-dom";

interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r shadow-md transform ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 lg:translate-x-0`}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b">
        <h1 className="text-xl font-semibold">Insecta</h1>
        <button className="lg:hidden text-gray-800" onClick={toggleSidebar}>
          ✕
        </button>
      </div>
      <nav className="mt-4 space-y-2 px-4">
        <Link
          to="/dashboard"
          className="block py-2 px-4 text-gray-800 rounded-lg hover:bg-gray-200"
        >
          Dashboard
        </Link>
        <Link
          to="/collections"
          className="block py-2 px-4 text-gray-800 rounded-lg hover:bg-gray-200"
        >
          Collections
        </Link>
        <Link
          to="/collect"
          className="block py-2 px-4 text-gray-800 rounded-lg hover:bg-gray-200"
        >
          Collect
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
