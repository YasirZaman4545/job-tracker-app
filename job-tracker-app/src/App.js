import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import EditJob from './pages/EditJob';
import JobDetails from './pages/JobDetails';

function App() {
  return (
    <JobProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="add" element={<AddJob />} />
            <Route path="edit/:id" element={<EditJob />} />
            <Route path="job/:id" element={<JobDetails />} />
          </Route>
        </Routes>
      </Router>
    </JobProvider>
  );
}

export default App;
