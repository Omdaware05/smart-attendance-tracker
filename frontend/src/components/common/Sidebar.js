import React from 'react';
import { 
  FaTachometerAlt, 
  FaUsers, 
  FaClipboardCheck, 
  FaExclamationTriangle,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, onToggle, onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { 
      icon: FaTachometerAlt, 
      label: 'Dashboard', 
      path: '/dashboard',
      active: location.pathname === '/dashboard'
    },
    { 
      icon: FaUsers, 
      label: 'Students', 
      path: '/students',
      active: location.pathname === '/students'
    },
    { 
      icon: FaClipboardCheck, 
      label: 'Attendance', 
      path: '/attendance',
      active: location.pathname === '/attendance'
    },
    { 
      icon: FaExclamationTriangle, 
      label: 'Alerts', 
      path: '/alerts',
      active: location.pathname === '/alerts'
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SA</span>
            </div>
            <span className="text-white font-semibold text-sm">Smart Attendance</span>
          </div>
          <button 
            onClick={onToggle}
            className="lg:hidden text-gray-400 hover:text-white p-1"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.path}
                href={item.path}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
                  ${item.active 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }
                `}
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = item.path;
                }}
              >
                <Icon className={`w-5 h-5 ${item.active ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="font-medium">{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                )}
              </a>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={onLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200 group"
          >
            <FaSignOutAlt className="w-5 h-5 text-gray-400 group-hover:text-white" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button 
        onClick={onToggle}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-gray-900 text-white rounded-lg shadow-lg"
      >
        <FaBars className="w-5 h-5" />
      </button>
    </>
  );
};

export default Sidebar;
