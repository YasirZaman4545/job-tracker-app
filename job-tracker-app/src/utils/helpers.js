// Date Formatting Utilities
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

export const formatRelativeDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = now - date;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

// Status Configuration
export const STATUS_CONFIG = {
  Applied: {
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: '📝',
    label: 'Applied',
  },
  Interviewing: {
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: '💼',
    label: 'Interviewing',
  },
  Offer: {
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: '🎉',
    label: 'Offer',
  },
  Rejected: {
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: '❌',
    label: 'Rejected',
  },
};

export const STATUS_OPTIONS = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

// Validation
export const validateJobData = (data) => {
  const errors = {};
  
  if (!data.company || data.company.trim() === '') {
    errors.company = 'Company name is required';
  }
  
  if (!data.jobTitle || data.jobTitle.trim() === '') {
    errors.jobTitle = 'Job title is required';
  }
  
  if (!data.status) {
    errors.status = 'Please select an application status';
  }
  
  if (!data.applicationDate) {
    errors.applicationDate = 'Application date is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Search and Filter
export const filterJobs = (jobs, searchTerm, statusFilter) => {
  let filtered = [...jobs];
  
  // Apply search filter
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(job =>
      job.company.toLowerCase().includes(term) ||
      job.jobTitle.toLowerCase().includes(term) ||
      (job.notes && job.notes.toLowerCase().includes(term))
    );
  }
  
  // Apply status filter
  if (statusFilter && statusFilter !== 'All') {
    filtered = filtered.filter(job => job.status === statusFilter);
  }
  
  return filtered;
};

// Sort
export const sortJobs = (jobs, sortBy) => {
  const sorted = [...jobs];
  
  switch (sortBy) {
    case 'date-desc':
      return sorted.sort((a, b) => new Date(b.applicationDate) - new Date(a.applicationDate));
    case 'date-asc':
      return sorted.sort((a, b) => new Date(a.applicationDate) - new Date(b.applicationDate));
    case 'company':
      return sorted.sort((a, b) => a.company.localeCompare(b.company));
    case 'status':
      return sorted.sort((a, b) => a.status.localeCompare(b.status));
    default:
      return sorted;
  }
};

// Generate unique ID
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Local Storage Helpers
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return defaultValue;
  }
};

export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting ${key} to localStorage:`, error);
    return false;
  }
};

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
    return false;
  }
};