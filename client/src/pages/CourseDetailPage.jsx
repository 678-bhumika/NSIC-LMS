import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const CourseDetailPage = () => {
    const [course, setCourse] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/courses/${id}`);
                setCourse(data);
            } catch (error) {
                console.error("Error fetching course details:", error);
            }
        };
        fetchCourse();
    }, [id]);

    if (!course) {
        return <div>Loading...</div>;
    }

    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto">
                <div className="lg:flex gap-12">
                    {/* Left Column */}
                    <div className="lg:w-2/3">
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h1 className="text-4xl font-bold text-nsic-blue mb-4">{course.title}</h1>
                            <p className="text-lg text-gray-700 mb-6">{course.description}</p>
                            
                            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Course Curriculum</h2>
                            <div className="space-y-4">
                                {course.curriculum.map((section, index) => (
                                    <div key={index} className="border rounded-lg p-4">
                                        <h3 className="font-semibold text-lg">{section.title}</h3>
                                        <ul className="list-disc list-inside mt-2 text-gray-600">
                                            {section.lectures.map((lecture, lIndex) => (
                                                <li key={lIndex}>{lecture.title}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:w-1/3 mt-8 lg:mt-0">
                        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                            <img src={course.thumbnail} alt={course.title} className="rounded-lg mb-4"/>
                            <button className="w-full bg-nsic-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 text-lg">
                                Enroll Now
                            </button>
                            <div className="mt-6 space-y-3 text-gray-700">
                                <p><strong>Instructor:</strong> {course.instructor}</p>
                                <p><strong>Category:</strong> {course.category}</p>
                                <p><strong>Level:</strong> {course.level}</p>
                                <p><strong>Lectures:</strong> {course.curriculum.reduce((acc, section) => acc + section.lectures.length, 0)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
