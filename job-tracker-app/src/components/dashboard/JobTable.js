import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';
import Button from '../common/Button';
import ConfirmDialog from '../common/ConfirmDialog';
import { STATUS_CONFIG, formatDate } from '../../utils/helpers';
import { useJobs } from '../../context/JobContext';

const JobTable = ({ jobs }) => {
  const navigate = useNavigate();
  const { deleteJob } = useJobs();
  const [jobToDelete, setJobToDelete] = useState(null);
  
  const handleDelete = () => {
    if (jobToDelete) {
      deleteJob(jobToDelete);
      setJobToDelete(null);
    }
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
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                Company
              </th>
              <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                Job Title
              </th>
              <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                Applied Date
              </th>
              <th className="px-4 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job, index) => (
              <tr
                key={job.id}
                className="hover:bg-slate-50 transition-colors animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => navigate(`/job/${job.id}`)}
              >
                <td className="px-4 py-4">
                  <div className="font-semibold text-slate-800">{job.company}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-slate-600">{job.jobTitle}</div>
                </td>
                <td className="px-4 py-4">
                  <Badge
                    variant={getStatusBadgeVariant(job.status)}
                    icon={STATUS_CONFIG[job.status]?.icon}
                  >
                    {job.status}
                  </Badge>
                </td>
                <td className="px-4 py-4">
                  <div className="text-slate-600">{formatDate(job.applicationDate)}</div>
                </td>
                <td className="px-4 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/job/${job.id}`)}
                    >
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/edit/${job.id}`)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setJobToDelete(job.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <ConfirmDialog
        isOpen={!!jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Application"
        message="Are you sure you want to delete this job application? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
      />
    </>
  );
};

export default JobTable;
