import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, enrollInCourse } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo, userProfile, fetchUserProfile } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollLoading, setEnrollLoading] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await getCourseById(id);
        setCourse(data);
      } catch (err) {
        setError('Failed to load course details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  // Check if user is enrolled when the component loads or userProfile changes
  useEffect(() => {
    if (userProfile && course) {
      const enrolled = userProfile.enrolledCourses.some(enrolledCourse => enrolledCourse._id === course._id);
      setIsEnrolled(enrolled);
    }
  }, [userProfile, course]);

  const handleEnroll = async () => {
    if (!userInfo) {
      navigate('/login'); // Redirect to login if not authenticated
      return;
    }
    setEnrollLoading(true);
    setError('');
    try {
      await enrollInCourse(id);
      setIsEnrolled(true);
      // Refresh user profile to get latest enrolled courses
      await fetchUserProfile();
    } catch (err) {
      setError(err.response?.data?.message || 'Enrollment failed.');
    } finally {
      setEnrollLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent border-solid rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error && !course) return <div className="p-10 text-center text-red-500">{error}</div>;
  if (!course) return null;

  return (
    <div className="bg-gray-50">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">

          {/* Left Column: Course Details & Curriculum */}
          <div className="lg:col-span-2">
            <div className="p-8 bg-white rounded-lg shadow-md">
              <h1 className="mb-4 text-4xl font-bold text-gray-800">{course.title}</h1>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">{course.description}</p>
              
              <h2 className="pb-2 mb-6 text-2xl font-semibold border-b border-gray-200">Course Curriculum</h2>
              <div className="space-y-4">
                {course.lectures.map((lecture, index) => (
                  <div key={index} className="flex items-center p-4 transition duration-200 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <div className="mr-4 text-blue-500">
                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <span className="font-medium text-gray-700">{lecture.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="sticky p-6 bg-white rounded-lg shadow-md top-24">
              <img src={course.thumbnail} alt={course.title} className="mb-4 rounded-lg shadow-lg"/>
              
              {isEnrolled ? (
                  <Link to={`/learn/${course._id}`} className="block w-full py-3 text-lg font-bold text-center text-white transition-transform duration-200 bg-green-600 rounded-lg shadow-md hover:bg-green-700 hover:scale-105">
                    Go to Course
                  </Link>
              ) : (
                  <button onClick={handleEnroll} disabled={enrollLoading} className="w-full py-3 text-lg font-bold text-white transition-transform duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 disabled:bg-blue-400 hover:scale-105">
                    {enrollLoading ? 'Enrolling...' : 'Enroll Now'}
                  </button>
              )}
              {error && <p className="mt-3 text-sm text-center text-red-600">{error}</p>}

              <div className="pt-6 mt-6 space-y-4 border-t border-gray-200">
                <p className="flex items-center text-gray-700">
                  <strong className="flex items-center mr-2">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    Instructor:
                  </strong> {course.instructorName}
                </p>
                <p className="flex items-center text-gray-700">
                  <strong className="flex items-center mr-2">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Duration:
                  </strong> {course.duration}
                </p>
                <p className="flex items-center text-gray-700">
                  <strong className="flex items-center mr-2">
                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                    Lectures:
                  </strong> {course.lectures.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;

