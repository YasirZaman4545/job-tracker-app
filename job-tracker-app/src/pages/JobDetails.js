import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { formatDate, formatRelativeDate, STATUS_CONFIG } from '../utils/helpers';

const JobDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getJobById, deleteJob } = useJobs();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  const job = getJobById(id);
  
  if (!job) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Job Not Found</h2>
          <p className="text-slate-600 mb-6">The job application you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }
  
  const handleDelete = () => {
    deleteJob(id);
    navigate('/');
  };
  
  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Applied':
        return 'primary';
      case 'Interviewing':
        return 'info';
      case 'Offer':
        return 'success';
      case 'Rejected':
        return 'danger';
      default:
        return 'default';
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-slate-600 hover:text-slate-800 mb-4 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Application Details</h1>
            <p className="text-slate-600">View and manage this application</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => navigate(`/edit/${id}`)}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              }
            >
              Edit
            </Button>
            <Button
              variant="danger"
              onClick={() => setShowDeleteDialog(true)}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              }
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
      
      {/* Job Details Card */}
      <Card className="animate-fade-in">
        {/* Header Section */}
        <div className="pb-6 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <h2 className="text-3xl font-bold text-slate-800">{job.company}</h2>
            <Badge
              variant={getStatusBadgeVariant(job.status)}
              icon={STATUS_CONFIG[job.status]?.icon}
              size="lg"
            >
              {job.status}
            </Badge>
          </div>
          <p className="text-xl text-slate-600">{job.jobTitle}</p>
        </div>
        
        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
          {/* Application Date */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Application Date
            </h3>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-lg font-semibold text-slate-800">{formatDate(job.applicationDate)}</p>
                <p className="text-sm text-slate-500">{formatRelativeDate(job.applicationDate)}</p>
              </div>
            </div>
          </div>
          
          {/* Created Date */}
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Added to Tracker
            </h3>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-lg font-semibold text-slate-800">{formatDate(job.createdAt)}</p>
                <p className="text-sm text-slate-500">{formatRelativeDate(job.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Notes Section */}
        {job.notes && (
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Notes
            </h3>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                {job.notes}
              </p>
            </div>
          </div>
        )}
        
        {/* Metadata */}
        <div className="pt-6 border-t border-slate-200">
          <p className="text-xs text-slate-400">
            Last updated: {formatDate(job.updatedAt)} ({formatRelativeDate(job.updatedAt)})
          </p>
        </div>
      </Card>
      
      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Delete Application"
        message="Are you sure you want to delete this job application? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
};

export default JobDetails;
