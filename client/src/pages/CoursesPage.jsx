import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from '../components/CourseCard';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                setCourses(data);
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="py-8">
            <h1 className="text-4xl font-bold text-center mb-12">All Courses</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {courses.length > 0 ? (
                    courses.map(course => (
                        <CourseCard key={course._id} course={course} />
                    ))
                ) : (
                    <p>Loading courses...</p>
                )}
            </div>
        </div>
    );
};

export default CoursesPage;
