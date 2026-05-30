import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { enrollCourse } from "../services/courseService";
import { useAuth } from "../context/AuthContext";

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  image?: string;
  lessons: { title: string }[];
};

const CoursesPage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState<string | null>(null);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses");
      setCourses(response.data.courses);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: string) => {
    if (!user) {
      toast.error("Please login to enroll");
      return;
    }
    setEnrollingId(courseId);
    try {
      const data = await enrollCourse(courseId);
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      toast.success("Successfully enrolled! 🎉");
    } catch (err: any) {
      const message = err.response?.data?.message || "Enroll failed";
      toast.error(message);
    } finally {
      setEnrollingId(null);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const getLevelBadge = (level: string) => {
    const l = level?.toLowerCase();
    if (l?.includes("beginner")) return "badge-beginner";
    if (l?.includes("intermediate")) return "badge-intermediate";
    if (l?.includes("advanced")) return "badge-advanced";
    return "badge-beginner";
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* HEADER */}
      <div className="gradient-primary-soft border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
              Explore Our Courses
            </h1>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Find the perfect course for your learning level and start improving today.
            </p>
          </div>
        </div>
      </div>

      {/* COURSES GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-slate-100">
                <div className="skeleton h-48 w-full" />
                <div className="p-6 space-y-3">
                  <div className="skeleton h-4 w-20" />
                  <div className="skeleton h-6 w-3/4" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-2/3" />
                  <div className="skeleton h-12 w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-20 animate-fade-in-up">
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📚</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No Courses Available</h2>
            <p className="text-slate-500">Check back soon for new courses!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={course._id}
                className="card-premium overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  {course.image ? (
                    <img
                      src={`http://localhost:5000/uploads/${course.image}`}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full gradient-primary-soft flex items-center justify-center">
                      <span className="text-5xl opacity-50">📚</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className={getLevelBadge(course.level)}>{course.level}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                      </svg>
                      {course.lessons?.length || 0} lessons
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {course.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-6 flex-grow">
                    {course.description}
                  </p>

                  <button
                    onClick={() => handleEnroll(course._id)}
                    disabled={enrollingId === course._id}
                    className="w-full btn-primary !py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {enrollingId === course._id ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Enrolling...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Enroll Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;