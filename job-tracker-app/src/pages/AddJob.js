import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import JobForm from '../components/jobs/JobForm';
import Toast from '../components/common/Toast';

const AddJob = () => {
  const navigate = useNavigate();
  const { addJob } = useJobs();
  const [toast, setToast] = useState(null);
  
  const handleSubmit = (formData) => {
    try {
      addJob(formData);
      setToast({
        message: 'Job application added successfully!',
        type: 'success',
      });
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setToast({
        message: 'Failed to add job application',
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
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Add New Application</h1>
        <p className="text-slate-600">Fill in the details of your job application</p>
      </div>
      
      {/* Form */}
      <JobForm onSubmit={handleSubmit} />
      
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

export default AddJob;
