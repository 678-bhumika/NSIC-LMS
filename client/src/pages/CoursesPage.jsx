import React, { useState, useEffect } from 'react';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';

// A Skeleton component for a better loading experience
const SkeletonCard = () => (
  <div className="bg-white p-4 rounded-lg shadow-md animate-pulse">
    <div className="w-full h-48 bg-gray-200 rounded-lg"></div>
    <div className="mt-4">
      <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
      <div className="w-1/2 h-4 mt-2 bg-gray-200 rounded"></div>
    </div>
    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
        <div className="w-1/3 h-4 bg-gray-200 rounded"></div>
        <div className="w-1/4 h-8 bg-gray-200 rounded-lg"></div>
    </div>
  </div>
);

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Using the centralized API service for consistency
        const { data } = await getCourses();
        setCourses(data);
      } catch (err) {
        setError('Failed to load courses. Please try again later.');
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container px-6 py-12 mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-800 md:text-5xl">Our Courses</h1>
          <p className="mt-4 text-lg text-gray-600">Explore our catalog of courses designed to empower your skills.</p>
        </div>

        {error && <p className="text-center text-red-500">{error}</p>}
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            // Show 6 skeleton cards while loading
            Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
          ) : courses.length > 0 ? (
            courses.map(course => (
              <CourseCard key={course._id} course={course} />
            ))
          ) : (
            // Show a message if there are no courses
            <div className="col-span-full text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-700">No Courses Found</h2>
              <p className="mt-2 text-gray-500">New courses are being added soon. Please check back later!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;

