import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} NSIC-LMS. All Rights Reserved.</p>
        <p className="text-sm mt-1">A Project for the National Small Industries Corporation.</p>
      </div>
    </footer>
  );
};

export default Footer;
