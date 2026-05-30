import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyCourses } from "../services/courseService";

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  image?: string;
  lessons: { title: string }[];
};

type EnrolledCourse = {
  course: Course;
  completedLessons: number[];
};

type MyCoursesResponse = {
  courses?: EnrolledCourse[];
};

const MyCoursesPage = () => {
  const [enrollments, setEnrollments] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMyCourses = async () => {
    try {
      const data = (await getMyCourses()) as MyCoursesResponse;
      const validEnrollments =
        data.courses?.filter(
          (item: any) => item && item.course && item.course.title
        ) || [];
      setEnrollments(validEnrollments);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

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
        <div className="skeleton h-10 w-48 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden border border-slate-100">
              <div className="skeleton h-48 w-full" />
              <div className="p-6 space-y-3">
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-3 w-full mt-4" />
                <div className="skeleton h-12 w-full mt-4" />
              </div>
            </div>
          ))}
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
            My Courses
          </h1>
          <p className="mt-2 text-slate-500">
            {enrollments.length > 0
              ? `You're enrolled in ${enrollments.length} course${enrollments.length > 1 ? "s" : ""}. Keep learning!`
              : "Start your learning journey by enrolling in a course."}
          </p>
        </div>

        {enrollments.length === 0 ? (
          <div className="card-premium text-center py-20 animate-fade-in-up">
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📖</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No Courses Yet</h2>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">
              Browse our catalog and enroll in a course to start learning English.
            </p>
            <Link to="/courses" className="btn-primary inline-flex items-center gap-2">
              Browse Courses
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrollments.map((enrollment, index) => {
              const course = enrollment.course;
              const totalLessons = course.lessons?.length || 0;
              const completedCount = enrollment.completedLessons?.length || 0;
              const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
              const isComplete = progress === 100;

              return (
                <div
                  key={course._id}
                  className="card-premium overflow-hidden group animate-fade-in-up flex flex-col"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  {/* Thumbnail */}
                  <div className="relative h-44 overflow-hidden">
                    {course.image ? (
                      <img
                        src={`http://localhost:5000/uploads/${course.image}`}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full gradient-primary-soft flex items-center justify-center">
                        <span className="text-4xl opacity-50">📚</span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className={getLevelBadge(course.level)}>{course.level}</span>
                    </div>
                    {isComplete && (
                      <div className="absolute top-4 right-4">
                        <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          Complete
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                      {course.title}
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-5 flex-grow">
                      {course.description}
                    </p>

                    {/* PROGRESS */}
                    <div className="mb-5">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-slate-600">Progress</span>
                        <span className="font-bold text-slate-900">{progress}%</span>
                      </div>
                      <div className="progress-bar-track">
                        <div
                          className="progress-bar-fill"
                          style={{
                            width: `${progress}%`,
                            background: isComplete
                              ? 'linear-gradient(90deg, #22c55e, #4ade80)'
                              : undefined,
                          }}
                        />
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5 text-right">
                        {completedCount} / {totalLessons} lessons completed
                      </p>
                    </div>

                    {/* CTA BUTTON */}
                    <Link
                      to={`/learning/${course._id}`}
                      className={`w-full text-center font-semibold py-3 rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm ${
                        isComplete
                          ? "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
                          : "btn-primary"
                      }`}
                    >
                      {isComplete ? (
                        <>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
                          </svg>
                          Review Course
                        </>
                      ) : completedCount === 0 ? (
                        <>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                          </svg>
                          Start Learning
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                          Continue Learning
                        </>
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCoursesPage;
