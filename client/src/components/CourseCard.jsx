import React from 'react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  // Fallback for missing thumbnail
  const thumbnailUrl = course.thumbnail || 'https://placehold.co/600x400/E2E8F0/4A5568?text=Course';

  // Determine the link based on the user's role (hypothetical, can be adapted)
  // For now, all cards on the main courses page link to the detail page.
  // On the dashboard, it would link to the player.
  const linkTo = window.location.pathname.includes('dashboard') ? `/learn/${course._id}` : `/courses/${course._id}`;
  const linkText = window.location.pathname.includes('dashboard') ? 'Start Learning' : 'View Details';

  return (
    <div className="flex flex-col h-full overflow-hidden transition duration-300 transform bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1">
      <Link to={linkTo} className="block">
        <img className="object-cover w-full h-48" src={thumbnailUrl} alt={course.title} />
      </Link>
      
      <div className="flex flex-col flex-grow p-5">
        <h3 className="mb-2 text-xl font-bold text-gray-800 line-clamp-2" style={{ minHeight: '3.5rem' }}>
          {course.title}
        </h3>
        
        <div className="flex items-center mt-2 mb-4 text-sm text-gray-500">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          <span>{course.instructorName || 'NSIC Staff'}</span>
        </div>

        {/* This div will push the button to the bottom */}
        <div className="flex-grow"></div>

        <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             <span>{course.duration}</span>
          </div>
          <Link to={linkTo} className={`px-4 py-2 text-sm font-semibold rounded-lg ${window.location.pathname.includes('dashboard') ? 'text-white bg-green-600 hover:bg-green-700' : 'text-white bg-blue-600 hover:bg-blue-700'}`}>
            {linkText}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

