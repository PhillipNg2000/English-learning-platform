import {
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import HomePage from "./pages/HomePage";

import LoginPage from "./pages/LoginPage";

import RegisterPage from "./pages/RegisterPage";

import DashboardPage from "./pages/DashboardPage";

import CoursesPage from "./pages/CoursesPage";

import Navbar from "./components/Navbar";
import AITutorChat from "./components/AITutorChat";

import ProtectedRoute from "./components/ProtectedRoute";

import MyCoursesPage from "./pages/MyCoursesPage";

import AdminPage from "./pages/AdminPage";

import AdminRoute from "./components/AdminRoute";
import LearningPage from "./pages/LearningPage";
import ProfilePage from "./pages/ProfilePage";
import FlashcardPage from "./pages/FlashcardPage";
import DictionaryPage from "./pages/DictionaryPage";
import LibraryPage from "./pages/LibraryPage";
import LiveClassesPage from "./pages/LiveClassesPage";
import MeetingRoom from "./pages/MeetingRoom";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 500,
            padding: '12px 16px',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#f8fafc',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#f8fafc',
            },
          },
        }}
      />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={
            <RegisterPage />
          }
        />

        <Route
          path="/courses"
          element={
            <CoursesPage />
          }
        />

        <Route
          path="/library"
          element={
            <LibraryPage />
          }
        />

        <Route
          path="/live-classes"
          element={
            <LiveClassesPage />
          }
        />

        <Route
          path="/live-classes/room/:roomName"
          element={
            <MeetingRoom />
          }
        />

        {/* PROTECTED */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-courses"
          element={
            <ProtectedRoute>
              <MyCoursesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/learning/:courseId"
          element={
            <ProtectedRoute>
              <LearningPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dictionary"
          element={
            <DictionaryPage />
          }
        />

        <Route
          path="/flashcards"
          element={
            <ProtectedRoute>
              <FlashcardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />

        <Route
          path="*"
          element={
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
              <h1 className="text-9xl font-black text-slate-200">
                404
              </h1>
              <h2 className="text-3xl font-bold text-slate-800 mt-4">
                Page Not Found
              </h2>
              <p className="text-slate-500 mt-2 text-center max-w-md">
                The page you're looking for doesn't exist or has
                been moved.
              </p>
              <Link
                to="/"
                className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200"
              >
                Go Back Home
              </Link>
            </div>
          }
        />
      </Routes>
      <AITutorChat />
    </div>
  );
}

export default App;