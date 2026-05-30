import { useState, useEffect, type FormEvent } from "react";
import toast from "react-hot-toast";
import { getResources, createResource, updateResource, deleteResource } from "../services/resourceService";

type Resource = {
  _id: string;
  title: string;
  description: string;
  category: string;
  fileUrl: string;
};

const AdminLibraryTab = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchResources = async () => {
    try {
      const data = await getResources();
      if (data.success) {
        setResources(data.resources);
      }
    } catch (err) {
      toast.error("Failed to load resources");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleEdit = (resource: Resource) => {
    setEditingId(resource._id);
    setTitle(resource.title);
    setDescription(resource.description);
    setCategory(resource.category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.success("Đã tải dữ liệu lên Form!");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setCategory("");
    setFiles([]);
    const fileInput = document.querySelector('#resourceFileInput') as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title || !description || !category) {
      toast.error("All fields are required");
      return;
    }

    if (!editingId && files.length === 0) {
      toast.error("Please select at least one file for new resource");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      if (files.length > 0) {
        files.forEach(f => {
          formData.append("files", f);
        });
      }

      let response;
      if (editingId) {
        response = await updateResource(editingId, formData);
      } else {
        response = await createResource(formData);
      }

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success(editingId ? "Updated successfully!" : "Created successfully!");
      cancelEdit();
      fetchResources();

    } catch (err: any) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) return;

    try {
      await deleteResource(id);
      toast.success("Resource deleted");
      setResources(resources.filter((r) => r._id !== id));
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* LEFT: FORM */}
      <div className="w-full lg:w-1/2">
        <div className="card-premium p-6 md:p-8 sticky top-24 animate-fade-in-up delay-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            {editingId ? "Edit Resource" : "Upload New Resource"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
              <input
                type="text"
                placeholder="e.g. 100 Common Phrasal Verbs"
                className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea
                placeholder="Describe this document..."
                className="w-full border border-slate-200 p-3.5 rounded-xl h-28 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
              <select
                className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select category...</option>
                <option value="Grammar">Grammar (Ngữ pháp)</option>
                <option value="Vocabulary">Vocabulary (Từ vựng)</option>
                <option value="Exercises">Exercises (Bài tập)</option>
                <option value="Mock Tests">Mock Tests (Đề thi thử)</option>
                <option value="Others">Others (Khác)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Document Files (PDF, Word...)</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-indigo-300 transition-colors bg-slate-50">
                <input
                  id="resourceFileInput"
                  type="file"
                  multiple
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 file:cursor-pointer"
                  onChange={(e) => {
                    if (e.target.files) {
                      setFiles(Array.from(e.target.files));
                    }
                  }}
                />
                {files.length > 0 && (
                  <div className="mt-3 space-y-1">
                    <p className="text-xs font-semibold text-slate-500">Selected files:</p>
                    {files.map((f, i) => (
                      <p key={i} className="text-xs text-indigo-600 truncate">{i + 1}. {f.name}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary !py-3.5 text-sm disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? "Processing..." : editingId ? "Update Resource" : "Upload Resource"}
              </button>

              {editingId && (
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

      {/* RIGHT: LIST */}
      <div className="w-full lg:w-1/2">
        <div className="animate-fade-in-up delay-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            Manage Resources
            {resources.length > 0 && (
              <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                {resources.length}
              </span>
            )}
          </h2>
          
          {fetching ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
            </div>
          ) : resources.length === 0 ? (
            <div className="card-premium text-center py-16">
              <p className="text-slate-500">No resources yet. Upload the first one!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {resources.map((res, index) => (
                <div key={res._id} className="card-premium p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0 text-indigo-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{res.title}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">
                        {res.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(res)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(res._id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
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
  );
};

export default AdminLibraryTab;
