import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Add auth state later
  const isLoggedIn = false;

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-nsic-blue">
          NSIC SkillHub
        </Link>
        <nav className="flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-nsic-blue">Home</Link>
          <Link to="/courses" className="text-gray-600 hover:text-nsic-blue">Courses</Link>
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="text-gray-600 hover:text-nsic-blue">Dashboard</Link>
              <button className="text-gray-600 hover:text-nsic-blue">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-nsic-blue">Login</Link>
              <Link to="/register" className="bg-nsic-blue text-white px-4 py-2 rounded-md hover:bg-opacity-90">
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
