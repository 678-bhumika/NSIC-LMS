import React from 'react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
      <Link to={`/course/${course._id}`}>
        <img className="w-full h-48 object-cover" src={course.thumbnail} alt={course.title} />
        <div className="p-6">
          <h3 className="text-xl font-semibold text-nsic-blue mb-2 h-14">{course.title}</h3>
          <p className="text-gray-500 text-sm mb-2">By {course.instructor}</p>
          <div className="flex justify-between items-center text-sm">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{course.category}</span>
            <span className="text-gray-600 font-medium">{course.level}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
