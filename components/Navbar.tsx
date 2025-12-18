
import React from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  userName: string;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, userName, onLogout }) => {
  const navItems = [
    { page: Page.PEER_ASSESSMENT, label: '他人评级' },
    { page: Page.SELF_ASSESSMENT, label: '自我评级' },
    { page: Page.COMPLETION_STATUS, label: '完成情况' },
    { page: Page.SUMMARY, label: '汇总展示' },
  ];

  return (
    <nav className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <span className="font-bold text-lg hidden sm:block">2025年度评估</span>
            <div className="flex space-x-1 sm:space-x-4 overflow-x-auto">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    currentPage === item.page
                      ? 'bg-indigo-700 text-white'
                      : 'text-indigo-100 hover:bg-indigo-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium hidden xs:block">{userName}</span>
            <button
              onClick={onLogout}
              className="text-indigo-100 hover:text-white p-2"
              title="退出登录"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
