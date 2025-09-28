import {React, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import nsicLogo from '../assets/logo.svg';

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

const HomePage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await getCourses();
                // Show only the first 3 courses for the homepage
                setCourses(data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching courses:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative text-center py-24 px-4 text-white bg-blue-600">
                 <div 
                    className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
                    style={{backgroundImage: `url(${nsicLogo})`, backgroundSize: '400px'}}>
                </div>
                <div className="relative z-10">
                    <h1 className="text-5xl font-extrabold mb-4 tracking-tight">Unlock Your Potential with NSIC SkillHub</h1>
                    <p className="max-w-3xl mx-auto text-xl mb-8 text-blue-100">Empowering India's MSMEs with industry-relevant skills and training programs.</p>
                    <Link to="/courses" className="px-8 py-3 text-lg font-bold text-blue-700 transition-transform duration-200 bg-white rounded-lg shadow-md hover:bg-gray-100 hover:scale-105">
                        Explore Courses
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800">Why Choose SkillHub?</h2>
                        <p className="mt-2 text-lg text-gray-600">Your partner in growth and excellence.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">Expert Instructors</h3>
                            <p className="text-gray-600">Learn from industry professionals with years of hands-on experience.</p>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
                            <p className="text-gray-600">Access courses anytime, anywhere, and learn at your own pace.</p>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
                            <p className="text-gray-600">Gain valuable skills that are in high demand in today's job market.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Featured Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? (
                            Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
                        ) : (
                            courses.map(course => <CourseCard key={course._id} course={course} />)
                        )}
                    </div>
                    <div className="mt-12 text-center">
                        <Link to="/courses" className="px-8 py-3 font-semibold text-white transition-transform duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 hover:scale-105">
                            View All Courses
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;

