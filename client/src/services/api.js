import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // The base URL for your backend server

// Create an Axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add an interceptor to automatically add the auth token to requests
api.interceptors.request.use((config) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  if (userInfo && userInfo.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return config;
});

// --- Authentication endpoints ---
export const registerUser = (userData) => api.post('/auth/register', userData);
export const loginUser = (userData) => api.post('/auth/login', userData);
export const getProfile = () => api.get('/auth/profile');

// --- Course endpoints ---
export const getCourses = () => api.get('/courses');
export const getCourseById = (id) => api.get(`/courses/${id}`);
export const enrollInCourse = (courseId) => api.post(`/courses/${courseId}/enroll`);
// This is the missing function
export const getCourseContent = (courseId) => api.get(`/courses/${courseId}/content`);

// --- Instructor endpoints ---
export const becomeInstructorRequest = () => api.post('/users/become-instructor');
export const createCourseRequest = (courseData) => api.post('/instructor/courses', courseData);
export const getMyCoursesRequest = () => api.get('/instructor/courses');

export default api;

