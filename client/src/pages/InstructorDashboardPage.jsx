import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyCoursesRequest } from '../services/api';
import CourseCard from '../components/CourseCard';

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
        <div className="container mx-auto p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold">Instructor Dashboard</h1>
                <Link to="/instructor/create-course" className="bg-purple-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-700">
                    Create New Course
                </Link>
            </div>
            <h2 className="text-2xl font-semibold mb-4">My Courses</h2>
            {loading ? <p>Loading courses...</p> : (
                courses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.map(course => <CourseCard key={course._id} course={course} />)}
                    </div>
                ) : <p>You have not created any courses yet.</p>
            )}
        </div>
    );
};

export default InstructorDashboardPage;
