import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from '../components/CourseCard';

const HomePage = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                // Show only first 3 for homepage
                setCourses(data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="text-center py-20 bg-nsic-blue text-white rounded-lg">
                <h1 className="text-5xl font-bold mb-4">Unlock Your Potential with NSIC SkillHub</h1>
                <p className="text-xl mb-8">Empowering India's MSMEs with industry-relevant skills and training.</p>
                <a href="/courses" className="bg-nsic-gold text-nsic-blue font-bold py-3 px-8 rounded-lg hover:opacity-90">
                    Explore Courses
                </a>
            </section>

            {/* Featured Courses Section */}
            <section className="py-16">
                <h2 className="text-3xl font-bold text-center mb-10">Featured Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map(course => (
                        <CourseCard key={course._id} course={course} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
