import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getLiveClasses } from "../services/liveClassService";
import toast from "react-hot-toast";

type LiveClass = {
  _id: string;
  title: string;
  description: string;
  roomName: string;
  startTime: string;
  duration: number;
  status: "scheduled" | "live" | "completed";
};

const LiveClassesPage = () => {
  const [classes, setClasses] = useState<LiveClass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await getLiveClasses();
        if (data.success) {
          setClasses(data.liveClasses);
        }
      } catch (err) {
        toast.error("Failed to load live classes");
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  const getStatusBadge = (s: string) => {
    switch (s) {
      case "live": return <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs font-bold uppercase animate-pulse flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-600"></span>LIVE NOW</span>;
      case "completed": return <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold uppercase">Completed</span>;
      default: return <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Upcoming</span>;
    }
  };

  const isLive = (status: string) => status === "live";

  return (
    <div className="min-h-screen bg-surface-50 pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Live <span className="text-transparent bg-clip-text gradient-primary">Classes</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join our interactive live sessions, practice speaking, and learn directly from expert teachers in real-time.
          </p>
        </div>

        {/* CONTENT GRID */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton h-64 rounded-2xl" />
            ))}
          </div>
        ) : classes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl text-indigo-600">🎥</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Live Classes Scheduled</h3>
            <p className="text-slate-500">Check back later for new live sessions!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls, idx) => (
              <div 
                key={cls._id} 
                className={`card-premium p-6 group flex flex-col h-full animate-fade-in-up ${isLive(cls.status) ? 'ring-2 ring-rose-500 shadow-rose-100' : ''}`}
                style={{ animationDelay: `${0.1 + idx * 0.05}s` }}
              >
                <div className="flex justify-between items-start mb-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${isLive(cls.status) ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                    </svg>
                  </div>
                  {getStatusBadge(cls.status)}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {cls.title}
                </h3>
                
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <span>{new Date(cls.startTime).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="text-slate-300">•</span>
                  <span>{cls.duration} mins</span>
                </div>

                <p className="text-slate-600 text-sm mb-8 flex-1">
                  {cls.description}
                </p>

                {isLive(cls.status) ? (
                  <Link 
                    to={`/live-classes/room/${cls.roomName}`}
                    className="w-full btn-primary !bg-rose-600 hover:!bg-rose-700 !py-3.5 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                    </svg>
                    Join Room Now
                  </Link>
                ) : cls.status === "scheduled" ? (
                  <button 
                    disabled
                    className="w-full btn-secondary opacity-60 cursor-not-allowed !py-3.5 flex items-center justify-center gap-2"
                  >
                    Waiting for Host...
                  </button>
                ) : (
                  <button 
                    disabled
                    className="w-full bg-slate-100 text-slate-400 rounded-xl font-bold !py-3.5 flex items-center justify-center gap-2"
                  >
                    Class Ended
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveClassesPage;
