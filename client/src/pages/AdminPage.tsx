import { useState, useEffect, type FormEvent } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { deleteCourseAPI } from "../services/courseService";
import AdminLibraryTab from "./AdminLibraryTab";
import AdminLiveClassTab from "./AdminLiveClassTab";

type Lesson = {
  title: string;
  videoUrl?: string;
  documentUrl?: string;
  documentFile?: File | null;
};

type Course = {
  _id: string;
  title: string;
  description: string;
  level: string;
  image?: string;
  lessons: Lesson[];
};

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"courses" | "library" | "live">("courses");
  const [courses, setCourses] = useState<Course[]>([]);
  
  // FORM STATE
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([{ title: "", videoUrl: "", documentUrl: "", documentFile: null }]);
  
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses");
      if (response.data.success) {
        setCourses(response.data.courses);
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to load courses");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAddLesson = () => {
    setLessons([...lessons, { title: "", videoUrl: "", documentUrl: "", documentFile: null }]);
  };

  const handleLessonChange = (index: number, field: keyof Lesson, value: string) => {
    const newLessons = [...lessons];
    newLessons[index] = { ...newLessons[index], [field]: value };
    setLessons(newLessons);
  };

  const handleLessonFileChange = (index: number, file: File | null) => {
    const newLessons = [...lessons];
    newLessons[index] = { ...newLessons[index], documentFile: file };
    setLessons(newLessons);
  };

  const handleRemoveLesson = (index: number) => {
    const newLessons = lessons.filter((_, i) => i !== index);
    setLessons(newLessons);
  };

  const handleEdit = (course: Course) => {
    setEditingCourseId(course._id);
    setTitle(course.title || "");
    setDescription(course.description || "");
    setLevel(course.level || "");
    // Ensure lessons have all fields even if old courses don't have them
    setLessons(course.lessons?.length ? course.lessons.map(l => ({
        title: l.title || "",
        videoUrl: l.videoUrl || "",
        documentUrl: l.documentUrl || "",
        documentFile: null
    })) : [{ title: "", videoUrl: "", documentUrl: "", documentFile: null }]);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    toast.success("Đã tải dữ liệu lên Form bên trái!");
  };

  const cancelEdit = () => {
    setEditingCourseId(null);
    setTitle("");
    setDescription("");
    setLevel("");
    setImage(null);
    setLessons([{ title: "", videoUrl: "", documentUrl: "", documentFile: null }]);
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title || !description || !level || lessons.length === 0 || lessons.some(l => !l.title)) {
      toast.error("All fields and at least one valid lesson are required");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("level", level);
      
      const lessonsData = lessons.map(l => ({
          title: l.title,
          videoUrl: l.videoUrl,
          documentUrl: l.documentUrl
      }));
      formData.append("lessons", JSON.stringify(lessonsData));

      lessons.forEach((lesson, index) => {
          if (lesson.documentFile) {
              formData.append(`lesson_document_${index}`, lesson.documentFile);
          }
      });
      
      if (image) {
        formData.append("image", image);
      }

      let response;
      if (editingCourseId) {
        // Use PUT for update
        const { updateCourseAPI } = await import("../services/courseService");
        response = await updateCourseAPI(editingCourseId, formData);
      } else {
        // Use POST for create
        response = await api.post("/courses", formData, {
            headers: {
            "Content-Type": "multipart/form-data",
            },
        });
        response = response.data; // Align with updateCourseAPI return structure
      }

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success(editingCourseId ? "Course updated successfully! 🎉" : "Course created successfully! 🎉");

      cancelEdit();
      
      // REFETCH
      fetchCourses();

    } catch (err: any) {
      const message = err.response?.data?.message || (editingCourseId ? "Update failed" : "Create failed");
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (courseId: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await deleteCourseAPI(courseId);
      toast.success("Course deleted");
      setCourses(courses.filter((c) => c._id !== courseId));
    } catch (err) {
      toast.error("Failed to delete course");
      console.log(err);
    }
  };

  const getLevelBadge = (level: string) => {
    const l = level?.toLowerCase();
    if (l?.includes("beginner")) return "badge-beginner";
    if (l?.includes("intermediate")) return "badge-intermediate";
    if (l?.includes("advanced")) return "badge-advanced";
    return "badge-beginner";
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">

        {/* HEADER */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Admin Panel</h1>
          </div>
          <p className="text-slate-500">Manage your courses and content.</p>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-4 border-b border-slate-200 mb-8">
          <button
            onClick={() => setActiveTab("courses")}
            className={`pb-4 px-2 font-bold text-sm transition-colors border-b-2 ${
              activeTab === "courses" 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Courses Management
          </button>
          <button
            onClick={() => setActiveTab("library")}
            className={`pb-4 px-2 font-bold text-sm transition-colors border-b-2 ${
              activeTab === "library" 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Library / Resources
          </button>
          <button
            onClick={() => setActiveTab("live")}
            className={`pb-4 px-2 font-bold text-sm transition-colors border-b-2 ${
              activeTab === "live" 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Live Classes
          </button>
        </div>

        {activeTab === "courses" ? (
          <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT: CREATE FORM */}
          <div className="w-full lg:w-1/2">
            <div className="card-premium p-6 md:p-8 sticky top-24 animate-fade-in-up delay-100">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {editingCourseId ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                  ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  )}
                </svg>
                {editingCourseId ? "Edit Course" : "Create New Course"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Course Title</label>
                  <input
                    type="text"
                    placeholder="e.g. English Grammar Basics"
                    className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                  <textarea
                    placeholder="Describe what students will learn..."
                    className="w-full border border-slate-200 p-3.5 rounded-xl h-28 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Level</label>
                  <select
                    className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    <option value="">Select level...</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Thumbnail Image (Optional)</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-indigo-300 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 file:cursor-pointer"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setImage(e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                      </svg>
                      Course Lessons
                    </h3>
                    <button 
                      type="button" 
                      onClick={handleAddLesson}
                      className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                      Add Lesson
                    </button>
                  </div>

                  <div className="space-y-4">
                    {lessons.map((lesson, index) => (
                      <div key={index} className="flex gap-3 items-start border border-slate-100 p-3 rounded-xl bg-white shadow-sm">
                        <span className="w-7 h-7 mt-1 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600 flex-shrink-0">
                          {index + 1}
                        </span>
                        
                        <div className="flex-1 space-y-2.5">
                            <input
                              type="text"
                              placeholder={`Lesson ${index + 1} title *`}
                              className="w-full border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                              value={lesson.title}
                              onChange={(e) => handleLessonChange(index, "title", e.target.value)}
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                <input
                                  type="text"
                                  placeholder={`Youtube Video URL`}
                                  className="w-full border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                  value={lesson.videoUrl || ""}
                                  onChange={(e) => handleLessonChange(index, "videoUrl", e.target.value)}
                                />
                                <div className="flex items-center gap-2 w-full border border-slate-200 p-1.5 rounded-lg bg-white">
                                  <input
                                    type="file"
                                    className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
                                    onChange={(e) => {
                                      if (e.target.files && e.target.files[0]) {
                                        handleLessonFileChange(index, e.target.files[0]);
                                      }
                                    }}
                                  />
                                  {(lesson.documentUrl || lesson.documentFile) && (
                                    <span className="text-[10px] font-bold text-green-600 px-2 flex-shrink-0">
                                      {lesson.documentFile ? 'New file' : 'Has file'}
                                    </span>
                                  )}
                                </div>
                            </div>
                        </div>

                        {lessons.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveLesson(index)}
                            className="p-2 mt-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors flex-shrink-0"
                            title="Remove Lesson"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                    <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 btn-primary !py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                    {loading ? (
                        <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {editingCourseId ? "Updating..." : "Creating..."}
                        </>
                    ) : (
                        <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            {editingCourseId ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            )}
                        </svg>
                        {editingCourseId ? "Update Course" : "Publish Course"}
                        </>
                    )}
                    </button>

                    {editingCourseId && (
                        <button
                            type="button"
                            onClick={cancelEdit}
                            className="btn-secondary !py-3.5 px-6 text-sm"
                        >
                            Cancel
                        </button>
                    )}
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT: COURSE LIST */}
          <div className="w-full lg:w-1/2">
            <div className="animate-fade-in-up delay-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                Manage Courses
                {courses.length > 0 && (
                  <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                    {courses.length}
                  </span>
                )}
              </h2>
              
              {fetching ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="skeleton h-24 rounded-2xl" />
                  ))}
                </div>
              ) : courses.length === 0 ? (
                <div className="card-premium text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📝</span>
                  </div>
                  <p className="text-slate-500">No courses yet. Create your first course!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {courses.map((course, index) => (
                    <div
                      key={course._id}
                      className="card-premium p-5 flex items-start gap-4 animate-fade-in-up"
                      style={{ animationDelay: `${0.3 + index * 0.08}s` }}
                    >
                      {/* Thumbnail */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        {course.image ? (
                          <img
                            src={`http://localhost:5000/uploads/${course.image}`}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full gradient-primary-soft flex items-center justify-center">
                            <span className="text-xl opacity-50">📚</span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 text-sm truncate">{course.title}</h3>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={getLevelBadge(course.level)}>{course.level}</span>
                          <span className="text-xs text-slate-400">
                            {course.lessons?.length || 0} lessons
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        {/* Edit */}
                        <button
                          onClick={() => handleEdit(course)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit course"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                          </svg>
                        </button>
                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(course._id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete course"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
        ) : activeTab === "library" ? (
          <AdminLibraryTab />
        ) : (
          <AdminLiveClassTab />
        )}
      </div>
    </div>
  );
};

export default AdminPage;