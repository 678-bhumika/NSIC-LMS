import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import nsicLogo from '../assets/logo.svg'; // Import the logo from the assets folder

const Navbar = () => {
  const { userInfo, userProfile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isInstructor = userProfile && userProfile.role === 'instructor';

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container flex items-center justify-between px-6 py-3 mx-auto">
        {/* Logo Section */}
        <Link to="/" className="flex items-center">
          {/* Use the imported logo variable here */}
          <img src={nsicLogo} alt="NSIC SkillHub Logo" className="h-10 w-auto" />
          <span className="ml-3 text-xl font-bold text-gray-800">NSIC-LMS</span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-8">
          <Link to="/" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">Home</Link>
          <Link to="/courses" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">Courses</Link>

          {userInfo ? (
            // --- User is Logged In ---
            <>
              <Link to="/dashboard" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">My Learning</Link>
              {isInstructor ? (
                <Link to="/instructor/dashboard" className="font-semibold text-purple-600 transition-colors duration-200 hover:text-purple-700">
                  Instructor
                </Link>
              ) : (
                <Link to="/become-instructor" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">
                  Become an Instructor
                </Link>
              )}
              <button 
                onClick={handleLogout} 
                className="px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-200 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Logout
              </button>
            </>
          ) : (
            // --- User is Logged Out ---
            <>
              <Link to="/login" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">Login</Link>
              <Link
                to="/register"
                className="px-4 py-2 font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

