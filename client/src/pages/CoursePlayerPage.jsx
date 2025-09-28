import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseContent } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CoursePlayerPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useAuth();
    
    const [course, setCourse] = useState(null);
    const [currentLecture, setCurrentLecture] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
            return;
        }

        const fetchCourseContent = async () => {
            try {
                const { data } = await getCourseContent(id);
                setCourse(data);
                if (data.lectures && data.lectures.length > 0) {
                    setCurrentLecture(data.lectures[0]);
                }
            } catch (err) {
                setError('You are not enrolled in this course or it does not exist.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourseContent();
    }, [id, userInfo, navigate]);

    if (loading) {
        return <div className="flex items-center justify-center h-screen"><p>Loading Course...</p></div>;
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-screen text-center">
                <p className="text-2xl text-red-600">{error}</p>
                <button onClick={() => navigate('/dashboard')} className="mt-4 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Back to Dashboard
                </button>
            </div>
        );
    }
    
    if (!course) return null;

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-1/4 bg-white shadow-lg overflow-y-auto">
                <div className="p-4 border-b">
                    <h2 className="text-xl font-bold">{course.title}</h2>
                    <p className="text-sm text-gray-500">by {course.instructorName}</p>
                </div>
                <nav>
                    <ul>
                        {course.lectures.map((lecture, index) => (
                            <li key={index}>
                                <button
                                    onClick={() => setCurrentLecture(lecture)}
                                    className={`w-full text-left p-4 text-sm ${currentLecture?._id === lecture._id ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-50'}`}
                                >
                                    {index + 1}. {lecture.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <div className="flex-1 bg-black flex items-center justify-center">
                    {currentLecture ? (
                        <video 
                            key={currentLecture.videoUrl} 
                            className="w-full max-h-full" 
                            controls 
                            autoPlay
                        >
                            <source src={currentLecture.videoUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <p className="text-white">Select a lecture to begin.</p>
                    )}
                </div>
                 <div className="p-4 bg-white border-t">
                    <h1 className="text-2xl font-bold">{currentLecture?.title || 'Course Player'}</h1>
                </div>
            </main>
        </div>
    );
};

export default CoursePlayerPage;

