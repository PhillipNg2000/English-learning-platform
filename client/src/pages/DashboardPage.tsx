import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats, getAllCourses } from "../services/courseService";
import { useAuth } from "../context/AuthContext";

type CourseProgress = {
  courseId: string;
  title: string;
  level: string;
  totalLessons: number;
  completedLessons: number;
  progress: number;
};

type DashboardStats = {
  totalCourses: number;
  completedCourses: number;
  inProgressCourses: number;
  totalLessons: number;
  totalCompleted: number;
  overallProgress: number;
  courseProgress: CourseProgress[];
};

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  image?: string;
  lessons: { title: string }[];
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [suggestedCourses, setSuggestedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [statsData, coursesData] = await Promise.all([
        getDashboardStats(),
        getAllCourses(),
      ]);

      if (statsData.success) {
        setStats(statsData.stats);

        // Find courses user hasn't enrolled in for suggestions
        if (coursesData.success) {
          const enrolledIds = statsData.stats.courseProgress.map(
            (c: CourseProgress) => c.courseId
          );
          const notEnrolled = coursesData.courses?.filter(
            (c: Course) => !enrolledIds.includes(c._id)
          ) || [];
          setSuggestedCourses(notEnrolled.slice(0, 3));
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getLevelBadge = (level: string) => {
    const l = level?.toLowerCase();
    if (l?.includes("beginner")) return "badge-beginner";
    if (l?.includes("intermediate")) return "badge-intermediate";
    if (l?.includes("advanced")) return "badge-advanced";
    return "badge-beginner";
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-6">
          <div className="skeleton h-10 w-64 mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-32 rounded-2xl" />
            ))}
          </div>
          <div className="skeleton h-64 rounded-2xl mt-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">

        {/* HEADER */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Welcome back! 👋
          </h1>
          <p className="mt-2 text-slate-500 text-lg">
            Here's an overview of your learning progress.
          </p>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Enrolled Courses */}
          <div className="stat-card stat-card-purple animate-fade-in-up delay-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Enrolled Courses</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats?.totalCourses || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
            </div>
          </div>

          {/* Completed */}
          <div className="stat-card stat-card-green animate-fade-in-up delay-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Completed</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats?.completedCourses || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Lessons Done */}
          <div className="stat-card stat-card-pink animate-fade-in-up delay-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Lessons Done</p>
                <p className="text-3xl font-extrabold text-slate-900">
                  {stats?.totalCompleted || 0}
                  <span className="text-base font-normal text-slate-400"> / {stats?.totalLessons || 0}</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="stat-card stat-card-amber animate-fade-in-up delay-400">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Overall Progress</p>
                <p className="text-3xl font-extrabold text-slate-900">{stats?.overallProgress || 0}%</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                </svg>
              </div>
            </div>
            <div className="mt-3">
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${stats?.overallProgress || 0}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* COURSE PROGRESS LIST */}
          <div className="lg:col-span-2">
            <div className="card-premium p-6 md:p-8 animate-fade-in-up delay-400">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Course Progress</h2>
                <Link
                  to="/my-courses"
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  View all →
                </Link>
              </div>

              {stats?.courseProgress && stats.courseProgress.length > 0 ? (
                <div className="space-y-4">
                  {stats.courseProgress.map((course, index) => (
                    <Link
                      to={`/learning/${course.courseId}`}
                      key={course.courseId}
                      className="block p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all duration-300 group"
                      style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                            <span className="text-lg">📖</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
                              {course.title}
                            </h3>
                            <span className={getLevelBadge(course.level)}>{course.level}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-900">{course.progress}%</p>
                          <p className="text-xs text-slate-400">
                            {course.completedLessons}/{course.totalLessons}
                          </p>
                        </div>
                      </div>
                      <div className="progress-bar-track">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📚</span>
                  </div>
                  <p className="text-slate-500 mb-4">You haven't enrolled in any courses yet.</p>
                  <Link to="/courses" className="btn-primary text-sm inline-flex items-center gap-2">
                    Browse Courses
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-6">

            {/* Quick Actions */}
            <div className="card-premium p-6 animate-fade-in-up delay-500">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Link
                  to="/courses"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Browse Courses</span>
                </Link>
                <Link
                  to="/my-courses"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Continue Learning</span>
                </Link>
              </div>
            </div>

            {/* Suggested Courses */}
            {suggestedCourses.length > 0 && (
              <div className="card-premium p-6 animate-fade-in-up delay-600">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Suggested For You</h2>
                <div className="space-y-3">
                  {suggestedCourses.map((course) => (
                    <Link
                      to="/courses"
                      key={course._id}
                      className="block p-3 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all duration-300"
                    >
                      <h4 className="font-semibold text-sm text-slate-900 mb-1">{course.title}</h4>
                      <div className="flex items-center justify-between">
                        <span className={getLevelBadge(course.level)}>{course.level}</span>
                        <span className="text-xs text-slate-400">{course.lessons?.length || 0} lessons</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;