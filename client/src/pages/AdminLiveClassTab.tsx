import { useState, useEffect, type FormEvent } from "react";
import toast from "react-hot-toast";
import { getLiveClasses, createLiveClass, updateLiveClass, deleteLiveClass } from "../services/liveClassService";

type LiveClass = {
  _id: string;
  title: string;
  description: string;
  roomName: string;
  startTime: string;
  duration: number;
  status: "scheduled" | "live" | "completed";
};

const AdminLiveClassTab = () => {
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("60");
  const [status, setStatus] = useState<"scheduled" | "live" | "completed">("scheduled");
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchClasses = async () => {
    try {
      const data = await getLiveClasses();
      if (data.success) {
        setClasses(data.liveClasses);
      }
    } catch (err) {
      toast.error("Failed to load live classes");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleEdit = (cls: LiveClass) => {
    setEditingId(cls._id);
    setTitle(cls.title);
    setDescription(cls.description);
    // Format date for datetime-local input (YYYY-MM-DDThh:mm)
    const dateStr = new Date(cls.startTime).toISOString().slice(0, 16);
    setStartTime(dateStr);
    setDuration(cls.duration.toString());
    setStatus(cls.status);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.success("Loaded to form!");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setStartTime("");
    setDuration("60");
    setStatus("scheduled");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title || !description || !startTime) {
      toast.error("Title, description, and start time are required");
      return;
    }

    setLoading(true);

    try {
      const data = {
        title,
        description,
        startTime,
        duration: Number(duration),
        status
      };

      let response;
      if (editingId) {
        response = await updateLiveClass(editingId, data);
      } else {
        response = await createLiveClass(data);
      }

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.success(editingId ? "Updated successfully!" : "Created successfully!");
      cancelEdit();
      fetchClasses();

    } catch (err: any) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this live class?")) return;

    try {
      await deleteLiveClass(id);
      toast.success("Live class deleted");
      setClasses(classes.filter((c) => c._id !== id));
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  const getStatusBadge = (s: string) => {
    switch (s) {
      case "live": return <span className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase animate-pulse">Live</span>;
      case "completed": return <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase">Completed</span>;
      default: return <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase">Scheduled</span>;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* LEFT: FORM */}
      <div className="w-full lg:w-1/2">
        <div className="card-premium p-6 md:p-8 sticky top-24 animate-fade-in-up delay-100">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
            </svg>
            {editingId ? "Edit Live Class" : "Schedule Live Class"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Class Title</label>
              <input
                type="text"
                placeholder="e.g. Speaking Practice"
                className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea
                placeholder="What will students learn..."
                className="w-full border border-slate-200 p-3.5 rounded-xl h-28 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Start Time</label>
                <input
                  type="datetime-local"
                  className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (mins)</label>
                <input
                  type="number"
                  className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>

            {editingId && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                <select
                  className="w-full border border-slate-200 p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="live">Live Now</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary !py-3.5 text-sm disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? "Processing..." : editingId ? "Update Class" : "Schedule Class"}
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
            Scheduled Classes
            {classes.length > 0 && (
              <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                {classes.length}
              </span>
            )}
          </h2>
          
          {fetching ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
            </div>
          ) : classes.length === 0 ? (
            <div className="card-premium text-center py-16">
              <p className="text-slate-500">No scheduled classes.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {classes.map((cls, index) => (
                <div key={cls._id} className="card-premium p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0 text-indigo-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{cls.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      {getStatusBadge(cls.status)}
                      <span className="text-xs text-slate-500">
                        {new Date(cls.startTime).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(cls)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(cls._id)}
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

export default AdminLiveClassTab;
