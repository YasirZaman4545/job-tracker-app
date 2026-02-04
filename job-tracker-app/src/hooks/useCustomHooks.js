import { useState, useEffect, useCallback } from 'react';

// Hook for handling form input
export const useFormInput = (initialValue = '') => {
  const [value, setValue] = useState(initialValue);
  
  const handleChange = (e) => {
    setValue(e.target.value);
  };
  
  const reset = () => {
    setValue(initialValue);
  };
  
  return {
    value,
    setValue,
    onChange: handleChange,
    reset,
  };
};

// Hook for modal state
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);
  
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  
  return {
    isOpen,
    open,
    close,
    toggle,
  };
};

// Hook for toast notifications
export const useToast = () => {
  const [toast, setToast] = useState(null);
  
  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    setToast({ message, type });
    
    setTimeout(() => {
      setToast(null);
    }, duration);
  }, []);
  
  const hideToast = useCallback(() => {
    setToast(null);
  }, []);
  
  return {
    toast,
    showToast,
    hideToast,
  };
};

// Hook for local storage
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
};

// Hook for debouncing
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
};

// Hook for window size
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return windowSize;
};

// Hook for detecting mobile
export const useIsMobile = () => {
  const { width } = useWindowSize();
  return width < 768;
};

// Hook for confirmation dialog
export const useConfirm = () => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmCallback, setConfirmCallback] = useState(null);
  
  const confirm = (callback) => {
    setConfirmCallback(() => callback);
    setIsConfirming(true);
  };
  
  const handleConfirm = () => {
    if (confirmCallback) {
      confirmCallback();
    }
    setIsConfirming(false);
    setConfirmCallback(null);
  };
  
  const handleCancel = () => {
    setIsConfirming(false);
    setConfirmCallback(null);
  };
  
  return {
    isConfirming,
    confirm,
    handleConfirm,
    handleCancel,
  };
};
