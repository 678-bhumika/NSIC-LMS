import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { becomeInstructorRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BecomeInstructorPage = () => {
    const navigate = useNavigate();
    const { userProfile, fetchUserProfile, profileLoading } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (success && !profileLoading && userProfile?.role === 'instructor') {
            const timer = setTimeout(() => {
                navigate('/instructor/dashboard');
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [success, profileLoading, userProfile, navigate]);

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const { data } = await becomeInstructorRequest();
            setSuccess(data.message);
            await fetchUserProfile();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-150px)] bg-gray-50">
            <div className="w-full max-w-2xl p-8 space-y-8 text-center bg-white rounded-xl shadow-lg">
                
                {/* Icon */}
                <div className="flex justify-center">
                    <div className="flex items-center justify-center w-20 h-20 text-white bg-purple-600 rounded-full">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                    </div>
                </div>

                <h1 className="text-4xl font-bold text-gray-800">Become an Instructor</h1>
                <p className="text-lg text-gray-600">
                    Join our community of instructors and share your knowledge with students. 
                </p>
                
                {error && <p className="p-3 text-sm font-medium text-red-800 bg-red-100 rounded-lg">{error}</p>}
                {success && <p className="p-3 text-sm font-medium text-green-800 bg-green-100 rounded-lg">{success}</p>}

                <div>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || success || profileLoading}
                        className="w-full px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed hover:shadow-lg"
                    >
                        {loading || profileLoading ? 'Processing...' : 'Start Your Journey'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BecomeInstructorPage;

