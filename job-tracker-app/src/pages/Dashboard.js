import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import StatsCard from '../components/dashboard/StatsCard';
import JobTable from '../components/dashboard/JobTable';
import SearchBar from '../components/dashboard/SearchBar';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import { filterJobs } from '../utils/helpers';

const Dashboard = () => {
  const navigate = useNavigate();
  const { jobs, getStatistics, importJobs } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toast, setToast] = useState(null);
  
  const stats = getStatistics();
  
  const filteredJobs = useMemo(() => {
    return filterJobs(jobs, searchTerm, statusFilter);
  }, [jobs, searchTerm, statusFilter]);
  
  const handleImport = async (file) => {
    try {
      const count = await importJobs(file);
      setToast({
        message: `Successfully imported ${count} job applications!`,
        type: 'success',
      });
    } catch (error) {
      setToast({
        message: error.message || 'Failed to import jobs',
        type: 'error',
      });
    }
  };
  
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
          <p className="text-slate-600">Track and manage all your job applications</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/add')}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          }
        >
          Add Application
        </Button>
      </div>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard
          title="Total Applications"
          value={stats.total}
          icon="📊"
          color="blue"
          delay={0}
        />
        <StatsCard
          title="Applied"
          value={stats.applied}
          icon="📝"
          color="purple"
          delay={100}
        />
        <StatsCard
          title="Interviewing"
          value={stats.interviewing}
          icon="💼"
          color="yellow"
          delay={200}
        />
        <StatsCard
          title="Offers"
          value={stats.offer}
          icon="🎉"
          color="green"
          delay={300}
        />
        <StatsCard
          title="Rejected"
          value={stats.rejected}
          icon="❌"
          color="red"
          delay={400}
        />
      </div>
      
      {/* Search and Filter */}
      {jobs.length > 0 && (
        <div className="animate-fade-in">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            onImport={handleImport}
          />
        </div>
      )}
      
      {/* Job List */}
      {jobs.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="No Applications Yet"
          description="Start tracking your job search by adding your first application"
          actionLabel="Add Your First Application"
          onAction={() => navigate('/add')}
        />
      ) : filteredJobs.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No Results Found"
          description="Try adjusting your search or filter criteria"
        />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-fade-in">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-800">
              Applications ({filteredJobs.length})
            </h2>
          </div>
          <JobTable jobs={filteredJobs} />
        </div>
      )}
      
      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
