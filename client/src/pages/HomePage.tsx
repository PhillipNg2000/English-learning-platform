import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllCourses } from "../services/courseService";

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  image?: string;
  lessons: { title: string }[];
};

const HomePage = () => {
  const { user } = useAuth();
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getAllCourses();
        if (data.success) {
          setFeaturedCourses(data.courses?.slice(0, 3) || []);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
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

      {/* ===== HERO SECTION ===== */}
      <section className="relative gradient-hero overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-purple-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="animate-fade-in-up">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-sm font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Start Learning Today
                </span>
              </div>

              <h1 className="animate-fade-in-up delay-100 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Master English
                <br />
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                  With Confidence
                </span>
              </h1>

              <p className="animate-fade-in-up delay-200 mt-6 text-lg md:text-xl text-indigo-200/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Interactive courses designed to take your English skills to the next level.
                Learn at your own pace with expert-crafted lessons.
              </p>

              <div className="animate-fade-in-up delay-300 mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                {user ? (
                  <Link
                    to="/my-courses"
                    className="btn-primary !py-4 !px-8 text-base inline-flex items-center justify-center gap-2"
                  >
                    Continue Learning
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="btn-primary !py-4 !px-8 text-base inline-flex items-center justify-center gap-2"
                    >
                      Get Started Free
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                    <Link
                      to="/courses"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white border-2 border-white/20 rounded-xl hover:bg-white/10 transition-all duration-300"
                    >
                      Browse Courses
                    </Link>
                  </>
                )}
              </div>

              {/* Stats */}
              <div className="animate-fade-in-up delay-400 mt-12 flex items-center justify-center lg:justify-start gap-8">
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-white">100+</p>
                  <p className="text-sm text-indigo-300/70">Lessons</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-white">10+</p>
                  <p className="text-sm text-indigo-300/70">Courses</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div>
                  <p className="text-2xl md:text-3xl font-bold text-white">500+</p>
                  <p className="text-sm text-indigo-300/70">Students</p>
                </div>
              </div>
            </div>

            {/* Right: Illustration Card */}
            <div className="flex-1 max-w-md lg:max-w-lg animate-fade-in-up delay-300">
              <div className="relative">
                <div className="absolute inset-0 gradient-primary rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative bg-white/10 border border-white/20 rounded-3xl p-8 backdrop-blur-sm">
                  <div className="space-y-4">
                    {/* Mock lesson cards */}
                    <div className="bg-white/15 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/30 flex items-center justify-center">
                          <span className="text-xl">📖</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">Grammar Basics</p>
                          <p className="text-indigo-300/70 text-xs">12 lessons</p>
                        </div>
                        <div className="ml-auto w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                          <span className="text-green-400 text-sm">✓</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/15 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center">
                          <span className="text-xl">🎧</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">Listening Skills</p>
                          <p className="text-indigo-300/70 text-xs">8 lessons</p>
                        </div>
                        <div className="ml-auto">
                          <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-indigo-400 rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/15 rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-pink-500/30 flex items-center justify-center">
                          <span className="text-xl">💬</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">Conversation</p>
                          <p className="text-indigo-300/70 text-xs">15 lessons</p>
                        </div>
                        <div className="ml-auto px-3 py-1 bg-indigo-500/30 rounded-full text-indigo-200 text-xs font-medium">
                          New
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L48 74.7C96 69 192 59 288 53.3C384 48 480 48 576 53.3C672 59 768 69 864 69.3C960 69 1056 59 1152 53.3C1248 48 1344 48 1392 48L1440 48V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Why Learn With <span className="gradient-text">EnglishHub</span>?
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Our platform provides everything you need to succeed in your English learning journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-premium p-8 text-center group">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Structured Curriculum</h3>
              <p className="text-slate-500 leading-relaxed">
                Carefully designed courses from beginner to advanced levels with clear learning objectives.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-premium p-8 text-center group">
              <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Track Your Progress</h3>
              <p className="text-slate-500 leading-relaxed">
                Monitor your learning journey with detailed progress tracking and personal dashboards.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-premium p-8 text-center group">
              <div className="w-16 h-16 rounded-2xl bg-pink-50 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Learn at Your Pace</h3>
              <p className="text-slate-500 leading-relaxed">
                Access lessons anytime, anywhere. Pick up right where you left off with our smart system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED COURSES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Featured Courses
              </h2>
              <p className="mt-2 text-slate-500">Start your learning journey with our top courses</p>
            </div>
            <Link
              to="/courses"
              className="btn-secondary inline-flex items-center gap-2 text-sm"
            >
              View All Courses
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-slate-100">
                  <div className="skeleton h-48 w-full" />
                  <div className="p-6 space-y-3">
                    <div className="skeleton h-4 w-20" />
                    <div className="skeleton h-6 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-10 w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredCourses.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📚</span>
              </div>
              <p className="text-slate-500 text-lg">No courses available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCourses.map((course, index) => (
                <div
                  key={course._id}
                  className="card-premium overflow-hidden group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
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
                        <span className="text-5xl opacity-60">📚</span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className={getLevelBadge(course.level)}>{course.level}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-sm text-slate-400 flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                        </svg>
                        {course.lessons?.length || 0} lessons
                      </span>
                      <Link
                        to="/courses"
                        className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                      >
                        Learn more →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden gradient-hero p-12 md:p-20 text-center">
            {/* Decorations */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            </div>

            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-indigo-200/80 text-lg max-w-xl mx-auto mb-8">
                Join thousands of students already improving their English with our platform.
              </p>
              {user ? (
                <Link
                  to="/courses"
                  className="btn-primary !py-4 !px-10 text-base inline-flex items-center gap-2"
                >
                  Explore Courses
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="btn-primary !py-4 !px-10 text-base inline-flex items-center gap-2"
                >
                  Sign Up for Free
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-xs">EN</span>
              </div>
              <span className="font-bold text-slate-800">
                English<span className="gradient-text">Hub</span>
              </span>
            </div>
            <p className="text-sm text-slate-400">
              © 2026 EnglishHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;