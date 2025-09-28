import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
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
    const [completedLectures, setCompletedLectures] = useState(new Set());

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
                setError('Access Denied. You are not enrolled in this course or it does not exist.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourseContent();
    }, [id, userInfo, navigate]);

    const handleLectureComplete = () => {
        setCompletedLectures(prev => new Set(prev).add(currentLecture._id));
    };
    
    const progressPercentage = course ? (completedLectures.size / course.lectures.length) * 100 : 0;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="p-8 text-center bg-white rounded-lg shadow-xl">
                    <h2 className="mb-4 text-2xl font-bold text-red-600">An Error Occurred</h2>
                    <p className="mb-6 text-gray-600">{error}</p>
                    <button onClick={() => navigate('/dashboard')} className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }
    
    if (!course) return null;

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <aside className="flex flex-col w-80 bg-white shadow-lg overflow-y-auto">
                <div className="p-5 border-b">
                    <Link to="/dashboard" className="text-sm text-blue-600 hover:underline">&larr; Back to Dashboard</Link>
                    <h2 className="mt-2 text-xl font-bold text-gray-800">{course.title}</h2>
                    <p className="text-sm text-gray-500">by {course.instructorName}</p>
                </div>
                {/* Progress Bar */}
                <div className="p-5">
                    <span className="text-sm font-semibold text-gray-600">Progress: {Math.round(progressPercentage)}%</span>
                    <div className="w-full mt-2 bg-gray-200 rounded-full h-2.5">
                         <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                </div>
                <nav className="flex-1">
                    <ul>
                        {course.lectures.map((lecture, index) => (
                            <li key={lecture._id}>
                                <button
                                    onClick={() => setCurrentLecture(lecture)}
                                    className={`w-full text-left p-4 text-sm flex items-center transition-colors duration-200 ${currentLecture?._id === lecture._id ? 'bg-blue-50 text-blue-700 font-semibold' : 'hover:bg-gray-50 text-gray-700'}`}
                                >
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 ${completedLectures.has(lecture._id) ? 'bg-green-500' : 'border-2 border-gray-400'}`}>
                                       {completedLectures.has(lecture._id) && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                                    </div>
                                    <span className="flex-1">{index + 1}. {lecture.title}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col bg-black">
                <div className="flex-1 flex items-center justify-center">
                    {currentLecture ? (
                        <video 
                            key={currentLecture.videoUrl} 
                            className="w-full max-h-full" 
                            controls 
                            autoPlay
                            onEnded={handleLectureComplete}
                        >
                            <source src={currentLecture.videoUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <p className="text-white text-xl">Select a lecture to begin your learning journey.</p>
                    )}
                </div>
                 <div className="p-5 bg-white border-t border-gray-200">
                    <h1 className="text-2xl font-bold text-gray-800">{currentLecture?.title || 'Course Player'}</h1>
                </div>
            </main>
        </div>
    );
};

export default CoursePlayerPage;

