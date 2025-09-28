import React from 'react';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { userInfo } = useAuth();

  return (
    <div className="container p-8 mx-auto">
      <h1 className="mb-4 text-4xl font-bold text-gray-800">
        Welcome to your Dashboard, {userInfo?.name}!
      </h1>
      <p className="mb-8 text-lg text-gray-600">
        This is your personal space to track your learning progress and manage your courses.
      </p>
      
      <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
        <h2 className="mb-4 text-2xl font-semibold text-gray-700">My Enrolled Courses</h2>
        {/* We will map over the user's enrolled courses and display them here in the future */}
        <p className="text-gray-500">You have not enrolled in any courses yet.</p>
        <div className="mt-6">
            <a href="/courses" className="px-5 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Browse Courses
            </a>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
