import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { becomeInstructorRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BecomeInstructorPage = () => {
    const navigate = useNavigate();
    const { fetchUserProfile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            await becomeInstructorRequest();
            // Refresh user profile to get the new 'instructor' role
            await fetchUserProfile();
            navigate('/instructor/dashboard');
        } catch (err) {
            setError('Something went wrong. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Become an Instructor</h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Join our community of instructors and share your knowledge with students on NSIC SkillHub. Create your own courses and build your brand.
            </p>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-purple-600 text-white font-bold py-3 px-8 rounded-lg text-xl hover:bg-purple-700 disabled:bg-purple-400"
            >
                {loading ? 'Processing...' : 'Apply Now'}
            </button>
        </div>
    );
};

export default BecomeInstructorPage;
