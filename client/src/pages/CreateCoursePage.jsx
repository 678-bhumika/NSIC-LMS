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
        <div className="container mx-auto p-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Create a New Course</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                 {error && <p className="p-3 text-sm text-center text-red-700 bg-red-100 rounded-md">{error}</p>}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Course Title</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full mt-1 p-2 border rounded-md"/>
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Course Description</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows="4" className="w-full mt-1 p-2 border rounded-md"></textarea>
                </div>
                <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-gray-700">Course Duration (e.g., 8 Hours)</label>
                    <input type="text" id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} required className="w-full mt-1 p-2 border rounded-md"/>
                </div>
                <button type="submit" disabled={loading} className="w-full py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 disabled:bg-purple-400">
                    {loading ? 'Creating...' : 'Create Course'}
                </button>
            </form>
        </div>
    );
};

export default CreateCoursePage;
