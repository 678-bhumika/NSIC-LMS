import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="container px-6 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Branding Section */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold text-blue-600">NSIC-LMS</h2>
            <p className="mt-2 text-gray-500">
              Empowering small industries through comprehensive learning and development programs.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="font-semibold text-gray-700 uppercase">Quick Links</h3>
            <div className="flex flex-col items-start mt-4 space-y-2">
              <Link to="/" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">Home</Link>
              <Link to="/courses" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">All Courses</Link>
              <Link to="/dashboard" className="text-gray-600 transition-colors duration-200 hover:text-blue-600">My Dashboard</Link>
            </div>
          </div>
        </div>

        <hr className="my-8 border-gray-200" />

        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

