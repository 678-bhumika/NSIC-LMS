import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyCoursesRequest } from '../services/api';
import CourseCard from '../components/CourseCard';

// Skeleton Card for loading state
const SkeletonCard = () => (
    <div className="bg-white p-4 rounded-lg shadow-md animate-pulse">
      <div className="w-full h-48 bg-gray-200 rounded-lg"></div>
      <div className="mt-4">
        <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
        <div className="w-1/2 h-4 mt-2 bg-gray-200 rounded"></div>
      </div>
    </div>
);

const InstructorDashboardPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await getMyCoursesRequest();
                setCourses(data);
            } catch (error) {
                console.error("Failed to fetch instructor courses", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-80px)]">
            <div className="container px-6 py-12 mx-auto">
                {/* Header Section */}
                <div className="flex flex-col items-start justify-between pb-8 mb-8 border-b border-gray-200 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">Instructor Dashboard</h1>
                        <p className="mt-1 text-lg text-gray-600">Manage your courses and connect with students.</p>
                    </div>
                    <Link to="/instructor/create-course" className="mt-4 md:mt-0 px-6 py-3 font-bold text-white transition-transform duration-200 bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 hover:scale-105">
                        Create New Course
                    </Link>
                </div>

                {/* My Courses Section */}
                <div>
                    <h2 className="mb-6 text-3xl font-semibold text-gray-700">My Courses</h2>
                    {loading ? (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)}
                        </div>
                    ) : courses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {courses.map(course => <CourseCard key={course._id} course={course} />)}
                        </div>
                    ) : (
                        // Empty State for No Courses
                        <div className="py-16 text-center bg-white border-2 border-dashed rounded-lg border-gray-300">
                             <div className="flex justify-center mb-4">
                                <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full">
                                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800">You haven't created any courses yet</h3>
                            <p className="mt-2 text-gray-500">Click the button above to create your first course and start teaching.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InstructorDashboardPage;

