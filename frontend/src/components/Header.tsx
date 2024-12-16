import React from "react";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <button
          className="lg:hidden p-2 text-gray-800 rounded-md hover:bg-gray-100"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <h1 className="text-lg font-semibold text-gray-800">Insecta</h1>

        <div className="flex items-center space-x-4">
          <a href="#" className="text-gray-800 hover:text-gray-600">
            Profile
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
