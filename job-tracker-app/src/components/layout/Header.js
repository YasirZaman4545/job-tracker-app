import React from 'react';
import { useJobs } from '../../context/JobContext';

const Header = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const { exportJobs } = useJobs();
  
  return (
    <header className="fixed top-0 left-0 md:left-[280px] right-0 h-[70px] bg-white border-b border-slate-200 z-30">
      <div className="flex items-center justify-between h-full px-4 md:px-8">
        {/* Left Section - Mobile Menu Button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          
          <div className="hidden md:block">
            <h2 className="text-xl font-bold text-slate-800">Application Tracker</h2>
            <p className="text-sm text-slate-500">Manage your job search efficiently</p>
          </div>
        </div>
        
        {/* Right Section - Actions */}
        <div className="flex items-center space-x-3">
          {/* Export Button */}
          <button
            onClick={exportJobs}
            className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="font-medium">Export</span>
          </button>
          
          {/* User Profile */}
          <div className="flex items-center space-x-3 px-4 py-2 bg-slate-100 rounded-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
              U
            </div>
            <span className="hidden sm:block font-medium text-slate-700">User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
