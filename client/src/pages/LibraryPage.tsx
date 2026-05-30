import { useState, useEffect } from "react";
import { getResources } from "../services/resourceService";
import toast from "react-hot-toast";

type Resource = {
  _id: string;
  title: string;
  description: string;
  category: string;
  fileUrl?: string;
  files?: string[];
};

const LibraryPage = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Grammar", "Vocabulary", "Exercises", "Mock Tests", "Others"];

  const fetchResources = async () => {
    try {
      setLoading(true);
      const data = await getResources(selectedCategory !== "All" ? selectedCategory : undefined);
      if (data.success) {
        setResources(data.resources);
      }
    } catch (err) {
      toast.error("Failed to load library resources");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [selectedCategory]);

  const getFileLink = (filename: string) => {
    return `http://localhost:5000/uploads/${filename}`;
  };

  return (
    <div className="min-h-screen bg-surface-50 pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Resource <span className="text-transparent bg-clip-text gradient-primary">Library</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover a wide range of study materials, grammar guides, vocabulary lists, and mock tests to boost your English skills.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 animate-fade-in-up delay-100">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CONTENT GRID */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton h-48 rounded-2xl" />
            ))}
          </div>
        ) : resources.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📚</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Resources Found</h3>
            <p className="text-slate-500">We couldn't find any materials in this category right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((res, idx) => (
              <div 
                key={res._id} 
                className="card-premium p-6 group flex flex-col h-full animate-fade-in-up"
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1.5 rounded-lg">
                    {res.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                  {res.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3">
                  {res.description}
                </p>

                <div className="flex flex-col gap-2 mt-auto">
                  {res.files && res.files.length > 0 ? (
                    res.files.map((file, i) => (
                      <a 
                        key={i}
                        href={getFileLink(file)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full btn-primary !py-2 !text-sm flex items-center justify-center gap-2 group-hover:bg-indigo-700 transition-colors"
                        title={file}
                      >
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        <span className="truncate max-w-[150px]">File {i + 1}</span>
                      </a>
                    ))
                  ) : res.fileUrl ? (
                    <a 
                      href={getFileLink(res.fileUrl)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full btn-primary !py-3 flex items-center justify-center gap-2 group-hover:bg-indigo-700"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Download
                    </a>
                  ) : (
                    <div className="w-full text-center py-2 text-sm text-slate-400 bg-slate-50 rounded-lg">No files available</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryPage;
