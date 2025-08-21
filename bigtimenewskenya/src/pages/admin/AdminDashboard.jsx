import React from 'react';
import Dashboard from '../components/admin/Dashboard';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Dashboard />
      </div>
    </div>
  );
};

export default AdminDashboard;