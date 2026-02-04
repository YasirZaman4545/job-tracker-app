import React from 'react';
import Select from '../common/Select';

const SearchBar = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter, onImport }) => {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImport(file);
    }
    e.target.value = '';
  };
  
  return (
    <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
      {/* Search Input */}
      <div className="flex-1 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by company, job title, or notes..."
          className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 transition-all"
        />
      </div>
      
      {/* Status Filter */}
      <div className="w-full md:w-48">
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={['All', 'Applied', 'Interviewing', 'Offer', 'Rejected']}
          placeholder="Filter by status"
        />
      </div>
      
      {/* Import Button */}
      <label className="relative cursor-pointer">
        <input
          type="file"
          accept=".json"
          onChange={handleFileUpload}
          className="hidden"
        />
        <div className="flex items-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors border border-slate-300">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          <span className="font-medium hidden sm:block">Import</span>
        </div>
      </label>
    </div>
  );
};

export default SearchBar;
