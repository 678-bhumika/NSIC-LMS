import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';

const DashboardPage = () => {
  const { userProfile, profileLoading } = useAuth();

  if (profileLoading || !userProfile) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-150px)]">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin"></div>
      </div>
    );
  }

  const { name, enrolledCourses } = userProfile;

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-80px)]">
      <div className="container px-6 py-12 mx-auto">
        {/* Header Section */}
        <div className="pb-8 mb-8 border-b border-gray-200">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome back, {name}!
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Let's continue your learning journey.
          </p>
        </div>
        
        {/* Enrolled Courses Section */}
        <div>
          <h2 className="mb-6 text-3xl font-semibold text-gray-700">My Enrolled Courses</h2>
          
          {enrolledCourses && enrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            // Empty State for No Courses
            <div className="py-16 text-center bg-white border-2 border-dashed rounded-lg border-gray-300">
                <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                    </div>
                </div>
              <h3 className="text-xl font-semibold text-gray-800">Your learning space is empty</h3>
              <p className="mt-2 text-gray-500">You haven't enrolled in any courses yet. Let's find one for you!</p>
              <div className="mt-6">
                <Link to="/courses" className="px-6 py-3 font-semibold text-white transition-transform duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 hover:scale-105">
                  Browse Courses
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

