import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import JobForm from '../components/jobs/JobForm';
import Toast from '../components/common/Toast';

const EditJob = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getJobById, updateJob } = useJobs();
  const [toast, setToast] = useState(null);
  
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
  
  const handleSubmit = (formData) => {
    try {
      updateJob(id, formData);
      setToast({
        message: 'Job application updated successfully!',
        type: 'success',
      });
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setToast({
        message: 'Failed to update job application',
        type: 'error',
      });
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
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Edit Application</h1>
        <p className="text-slate-600">Update the details of your job application</p>
      </div>
      
      {/* Form */}
      <JobForm initialData={job} onSubmit={handleSubmit} isEdit />
      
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

export default EditJob;
