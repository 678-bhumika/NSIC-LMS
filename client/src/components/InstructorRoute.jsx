import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const InstructorRoute = () => {
  const { userProfile, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  // Check for profile and if the role is 'instructor'
  return userProfile && userProfile.role === 'instructor' ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

export default InstructorRoute;
