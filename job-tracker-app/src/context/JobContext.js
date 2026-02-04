import React, { createContext, useContext, useReducer, useEffect } from 'react';

const JobContext = createContext();

const STORAGE_KEY = 'jobTracker_applications';

// Action Types
const ActionTypes = {
  SET_JOBS: 'SET_JOBS',
  ADD_JOB: 'ADD_JOB',
  UPDATE_JOB: 'UPDATE_JOB',
  DELETE_JOB: 'DELETE_JOB',
  IMPORT_JOBS: 'IMPORT_JOBS',
  CLEAR_ALL: 'CLEAR_ALL',
};

// Initial State
const initialState = {
  jobs: [],
  loading: false,
};

// Reducer
const jobReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_JOBS:
      return {
        ...state,
        jobs: action.payload,
        loading: false,
      };

    case ActionTypes.ADD_JOB:
      return {
        ...state,
        jobs: [action.payload, ...state.jobs],
      };

    case ActionTypes.UPDATE_JOB:
      return {
        ...state,
        jobs: state.jobs.map(job =>
          job.id === action.payload.id ? action.payload : job
        ),
      };

    case ActionTypes.DELETE_JOB:
      return {
        ...state,
        jobs: state.jobs.filter(job => job.id !== action.payload),
      };

    case ActionTypes.IMPORT_JOBS:
      return {
        ...state,
        jobs: action.payload,
      };

    case ActionTypes.CLEAR_ALL:
      return {
        ...state,
        jobs: [],
      };

    default:
      return state;
  }
};

// Provider Component
export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  // Load jobs from localStorage on mount
  useEffect(() => {
    try {
      const storedJobs = localStorage.getItem(STORAGE_KEY);
      if (storedJobs) {
        const jobs = JSON.parse(storedJobs);
        dispatch({ type: ActionTypes.SET_JOBS, payload: jobs });
      } else {
        dispatch({ type: ActionTypes.SET_JOBS, payload: [] });
      }
    } catch (error) {
      console.error('Error loading jobs from localStorage:', error);
      dispatch({ type: ActionTypes.SET_JOBS, payload: [] });
    }
  }, []);

  // Save jobs to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.jobs));
    } catch (error) {
      console.error('Error saving jobs to localStorage:', error);
    }
  }, [state.jobs]);

  // Actions
  const addJob = (jobData) => {
    const newJob = {
      id: Date.now().toString(),
      ...jobData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: ActionTypes.ADD_JOB, payload: newJob });
    return newJob;
  };

  const updateJob = (id, jobData) => {
    const updatedJob = {
      ...jobData,
      id,
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: ActionTypes.UPDATE_JOB, payload: updatedJob });
    return updatedJob;
  };

  const deleteJob = (id) => {
    dispatch({ type: ActionTypes.DELETE_JOB, payload: id });
  };

  const getJobById = (id) => {
    return state.jobs.find(job => job.id === id);
  };

  const exportJobs = () => {
    if (state.jobs.length === 0) {
      alert('No applications to export. Please add some job applications first!');
      return;
    }
    
    const dataStr = JSON.stringify(state.jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importJobs = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const jobs = JSON.parse(e.target.result);
          if (Array.isArray(jobs)) {
            dispatch({ type: ActionTypes.IMPORT_JOBS, payload: jobs });
            resolve(jobs.length);
          } else {
            reject(new Error('Invalid JSON format: expected an array'));
          }
        } catch (error) {
          reject(new Error('Failed to parse JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const clearAllJobs = () => {
    dispatch({ type: ActionTypes.CLEAR_ALL });
  };

  // Statistics
  const getStatistics = () => {
    const total = state.jobs.length;
    const applied = state.jobs.filter(job => job.status === 'Applied').length;
    const interviewing = state.jobs.filter(job => job.status === 'Interviewing').length;
    const offer = state.jobs.filter(job => job.status === 'Offer').length;
    const rejected = state.jobs.filter(job => job.status === 'Rejected').length;

    return {
      total,
      applied,
      interviewing,
      offer,
      rejected,
    };
  };

  const value = {
    jobs: state.jobs,
    loading: state.loading,
    addJob,
    updateJob,
    deleteJob,
    getJobById,
    exportJobs,
    importJobs,
    clearAllJobs,
    getStatistics,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};

// Custom Hook
export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

export default JobContext;