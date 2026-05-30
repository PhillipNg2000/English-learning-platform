import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyCourses, completeLessonAPI } from "../services/courseService";

type Lesson = {
  title: string;
  videoUrl?: string;
  documentUrl?: string;
};

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  lessons: Lesson[];
};

type EnrolledCourse = {
  course: Course;
  completedLessons: number[];
};

type MyCoursesResponse = {
  courses?: EnrolledCourse[];
};

const LearningPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [enrollment, setEnrollment] = useState<EnrolledCourse | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completing, setCompleting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchCourseData();
  }, [courseId]);

  const fetchCourseData = async () => {
    try {
      const data = (await getMyCourses()) as MyCoursesResponse;
      
      const courseData = data.courses?.find(
        (item: any) => item?.course?._id === courseId
      );

      if (!courseData) {
        toast.error("Course not found or not enrolled");
        navigate("/my-courses");
        return;
      }

      setEnrollment(courseData);
      
      // Auto-select the first uncompleted lesson, or the first lesson
      const firstUncompleted = courseData.course.lessons?.findIndex(
        (_: any, i: number) => !courseData.completedLessons?.includes(i)
      );
      
      if (firstUncompleted !== -1 && firstUncompleted !== undefined) {
        setActiveLessonIndex(firstUncompleted);
      } else {
        setActiveLessonIndex(0);
      }
      
    } catch (err) {
      console.log(err);
      toast.error("Failed to load course");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLesson = async () => {
    if (!enrollment || !courseId) return;

    setCompleting(true);
    try {
      await completeLessonAPI(courseId, activeLessonIndex);
      toast.success("Lesson completed! 🎉");
      
      // Update local state without refetching everything
      setEnrollment((prev) => {
        if (!prev) return prev;
        const newCompleted = [...(prev.completedLessons || [])];
        if (!newCompleted.includes(activeLessonIndex)) {
          newCompleted.push(activeLessonIndex);
        }
        return { ...prev, completedLessons: newCompleted };
      });

      // Move to next lesson if available
      if (activeLessonIndex < (enrollment.course.lessons?.length || 0) - 1) {
        setActiveLessonIndex((prev) => prev + 1);
      }

    } catch (err) {
      console.log(err);
      toast.error("Failed to complete lesson");
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-64px)]">
        <div className="flex-1 p-8">
          <div className="skeleton h-6 w-40 mb-6" />
          <div className="skeleton h-10 w-2/3 mb-8" />
          <div className="skeleton h-96 w-full rounded-2xl" />
        </div>
        <div className="hidden lg:block w-80 border-l p-6">
          <div className="skeleton h-6 w-32 mb-6" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-16 w-full rounded-xl" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!enrollment) {
    return null;
  }

  const { course, completedLessons } = enrollment;
  const activeLesson = course.lessons?.[activeLessonIndex];
  const isCompleted = completedLessons?.includes(activeLessonIndex);
  const progress = course.lessons?.length ? Math.round((completedLessons.length / course.lessons.length) * 100) : 0;
  const isAllComplete = progress === 100;

  const getYouTubeEmbedUrl = (url?: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11)
      ? `https://www.youtube.com/embed/${match[2]}`
      : null;
  };

  const getDocumentLink = (url?: string) => {
    if (!url) return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `http://localhost:5000/uploads/${url}`;
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-surface-50">
      
      {/* LEFT: CONTENT AREA */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Back Button */}
          <button 
            onClick={() => navigate("/my-courses")}
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-medium mb-6 transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back to My Courses
          </button>

          {/* Course Title */}
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">{course.title}</h1>
            {/* Mobile sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
              Course Content ({completedLessons?.length || 0}/{course.lessons?.length || 0})
            </button>
          </div>

          {/* Lesson Content */}
          <div className="card-premium p-6 md:p-10 animate-fade-in-up delay-100">
            {activeLesson ? (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-lg">
                    LESSON {activeLessonIndex + 1}
                  </span>
                  {isCompleted && (
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-lg flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Completed
                    </span>
                  )}
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-8">
                  {activeLesson.title}
                </h2>
                
                {/* Content Area */}
                <div className="mb-8 space-y-6">
                  {/* Video Player */}
                  {activeLesson.videoUrl && getYouTubeEmbedUrl(activeLesson.videoUrl) && (
                    <div className="relative w-full overflow-hidden rounded-2xl shadow-lg" style={{ paddingTop: '56.25%' }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={getYouTubeEmbedUrl(activeLesson.videoUrl)!}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}

                  {/* Document Link */}
                  {activeLesson.documentUrl && (
                    <a 
                      href={getDocumentLink(activeLesson.documentUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 bg-indigo-50/50 border border-indigo-100 rounded-2xl hover:bg-indigo-50 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm text-indigo-600 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 text-sm">Tài liệu đính kèm</h3>
                        <p className="text-slate-500 text-xs mt-0.5">Bấm vào để mở tài liệu trong tab mới</p>
                      </div>
                      <svg className="w-5 h-5 text-indigo-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </a>
                  )}

                  {!activeLesson.videoUrl && !activeLesson.documentUrl && (
                    <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[350px]">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                      </div>
                      <p className="text-slate-400 text-sm font-medium">Chưa có nội dung cho bài học này</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {activeLessonIndex > 0 && (
                      <button
                        onClick={() => setActiveLessonIndex(prev => prev - 1)}
                        className="btn-secondary !py-2.5 !px-5 text-sm inline-flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                        </svg>
                        Previous
                      </button>
                    )}
                  </div>
                  
                  <button
                    onClick={handleCompleteLesson}
                    disabled={isCompleted || completing}
                    className={`inline-flex items-center gap-2 font-semibold py-3 px-8 rounded-xl text-sm transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-green-50 text-green-600 border border-green-200 cursor-not-allowed'
                        : 'btn-primary'
                    }`}
                  >
                    {completing ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Completing...
                      </>
                    ) : isCompleted ? (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Completed
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        Complete Lesson
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500">No lessons available for this course.</p>
              </div>
            )}
          </div>

          {/* All Complete */}
          {isAllComplete && (
            <div className="mt-8 card-premium p-8 text-center border-green-200 bg-green-50/50 animate-scale-in">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎉</span>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">
                Congratulations!
              </h3>
              <p className="text-green-600 mb-6">
                You've completed all lessons in this course!
              </p>
              <Link
                to="/courses"
                className="btn-primary inline-flex items-center gap-2 text-sm"
              >
                Explore More Courses
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* RIGHT: SIDEBAR / LESSONS LIST */}
      <div className={`
        fixed lg:relative right-0 top-0 h-full z-50 lg:z-auto
        w-80 bg-white border-l border-slate-200 flex flex-col
        transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="p-5 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">Course Content</h3>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 hover:bg-slate-100 rounded-lg"
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
            <span>Progress</span>
            <span className="font-bold text-slate-700">{progress}%</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{
                width: `${progress}%`,
                background: isAllComplete ? 'linear-gradient(90deg, #22c55e, #4ade80)' : undefined,
              }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-2 text-right">
            {completedLessons?.length || 0} / {course.lessons?.length || 0} lessons
          </p>
        </div>

        {/* Lessons List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {course.lessons?.map((lesson, index) => {
            const completed = completedLessons?.includes(index);
            const isActive = activeLessonIndex === index;

            return (
              <button
                key={index}
                onClick={() => {
                  setActiveLessonIndex(index);
                  setSidebarOpen(false);
                }}
                className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 flex items-center gap-3 ${
                  isActive 
                    ? 'bg-indigo-50 border border-indigo-200' 
                    : 'hover:bg-slate-50 border border-transparent'
                }`}
              >
                {/* Status icon */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  completed 
                    ? 'bg-green-100'
                    : isActive 
                      ? 'bg-indigo-100' 
                      : 'bg-slate-100'
                }`}>
                  {completed ? (
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                      {index + 1}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold mb-0.5 ${
                    isActive ? 'text-indigo-500' : 'text-slate-400'
                  }`}>
                    LESSON {index + 1}
                  </p>
                  <p className={`text-sm font-medium truncate ${
                    isActive 
                      ? 'text-indigo-700'
                      : completed 
                        ? 'text-slate-500' 
                        : 'text-slate-700'
                  }`}>
                    {lesson.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
    </div>
  );
};

export default LearningPage;
