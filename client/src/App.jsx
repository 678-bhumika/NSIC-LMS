import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

// Import Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import InstructorRoute from './components/InstructorRoute';

// Import Page Components
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CoursePlayerPage from './pages/CoursePlayerPage';
import BecomeInstructorPage from './pages/BecomeInstructorPage';
import InstructorDashboardPage from './pages/InstructorDashboardPage';
import CreateCoursePage from './pages/CreateCoursePage';

// Main App Layout - Renders Navbar/Footer and a placeholder for the page content
const AppLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">
      <Outlet /> {/* Child routes will render here */}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* --- Group 1: All routes that share the main layout (Navbar/Footer) --- */}
      <Route path="/" element={<AppLayout />}>
        {/* Public Routes */}
        <Route index element={<HomePage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:id" element={<CourseDetailPage />} />
        <Route path="become-instructor" element={<BecomeInstructorPage />} />

        {/* Protected Student Routes (these will also have the layout) */}
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>

        {/* Protected Instructor Routes (these will also have the layout) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<InstructorRoute />}>
            <Route path="instructor/dashboard" element={<InstructorDashboardPage />} />
            <Route path="instructor/create-course" element={<CreateCoursePage />} />
          </Route>
        </Route>
      </Route>

      {/* --- Group 2: Full-screen routes that DO NOT have the main layout --- */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Full-screen Route (Course Player) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/learn/:id" element={<CoursePlayerPage />} />
      </Route>
    </Routes>
  );
}

export default App;

