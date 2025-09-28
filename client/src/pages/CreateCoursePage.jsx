import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourseRequest } from '../services/api';

const CreateCoursePage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await createCourseRequest({ title, description, duration });
            navigate('/instructor/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create course.');
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-2xl space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-800">Create a New Course</h1>
                    <p className="mt-2 text-lg text-gray-600">Fill out the details below to launch your new course.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg space-y-6">
                    {error && <p className="p-3 text-sm font-medium text-center text-red-800 bg-red-100 rounded-lg">{error}</p>}
                    
                    {/* Course Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Course Title</label>
                        <div className="relative mt-1">
                             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                            </span>
                            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full py-2 pl-10 pr-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                        </div>
                    </div>

                    {/* Course Description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Course Description</label>
                        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows="4" className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
                    </div>

                    {/* Course Duration */}
                    <div>
                        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">Course Duration (e.g., 8 Hours)</label>
                         <div className="relative mt-1">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </span>
                            <input type="text" id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} required className="w-full py-2 pl-10 pr-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                        </div>
                    </div>
                    
                    <button type="submit" disabled={loading} className="w-full py-3 text-lg font-bold text-white transition-all duration-300 bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed hover:shadow-lg">
                        {loading ? 'Creating...' : 'Create Course'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateCoursePage;

