import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinkClass = (path: string) =>
    `relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
      isActive(path)
        ? "text-indigo-600 bg-indigo-50"
        : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
    }`;

  const renderAvatar = () => {
    if (user?.avatar) {
      return (
        <img 
          src={`http://localhost:5000/uploads/${user.avatar}`} 
          alt="Avatar" 
          className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm"
        />
      );
    }
    return (
      <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center border-2 border-white shadow-sm">
        <span className="text-white text-xs font-bold uppercase">
          {user?.name ? user.name.charAt(0) : user?.role === "admin" ? "A" : "U"}
        </span>
      </div>
    );
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-shadow">
              <span className="text-white font-bold text-sm">EN</span>
            </div>
            <span className="text-lg font-bold text-slate-800 hidden sm:block">
              English<span className="gradient-text">Hub</span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>

            {user && (
              <Link to="/dashboard" className={navLinkClass("/dashboard")}>
                Dashboard
              </Link>
            )}

            <Link to="/courses" className={navLinkClass("/courses")}>
              Courses
            </Link>

            <Link to="/library" className={navLinkClass("/library")}>
              Library
            </Link>

            <Link to="/live-classes" className={navLinkClass("/live-classes")}>
              Live Classes
            </Link>

            <Link to="/dictionary" className={navLinkClass("/dictionary")}>
              Dictionary
            </Link>

            {user && (
              <>
                <Link to="/my-courses" className={navLinkClass("/my-courses")}>
                  My Courses
                </Link>
                <Link to="/flashcards" className={navLinkClass("/flashcards")}>
                  Flashcards
                </Link>
              </>
            )}

            {user?.role === "admin" && (
              <Link
                to="/admin"
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  isActive("/admin")
                    ? "text-rose-600 bg-rose-50"
                    : "text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Admin
                </span>
              </Link>
            )}
          </div>

          {/* AUTH BUTTONS */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-indigo-300 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  {renderAvatar()}
                  <span className="text-sm font-semibold text-slate-700 max-w-[100px] truncate">
                    {user.name || "User"}
                  </span>
                  <svg className={`w-4 h-4 text-slate-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>

                {/* DROPDOWN */}
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)}></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 z-50 py-2 animate-scale-in origin-top-right">
                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                        Profile Settings
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                        </svg>
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 rounded-lg transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm !py-2 !px-5"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-slate-200/60 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {user && (
              <div className="flex items-center gap-3 px-3 py-3 mb-2 border-b border-slate-200">
                {renderAvatar()}
                <div>
                  <p className="text-sm font-bold text-slate-900">{user.name || "User"}</p>
                  <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                </div>
              </div>
            )}
            
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/")}`}>Home</Link>
            
            {user && (
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/dashboard")}`}>Dashboard</Link>
            )}

            <Link to="/courses" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/courses")}`}>Courses</Link>
            <Link to="/library" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/library")}`}>Library</Link>
            <Link to="/live-classes" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/live-classes")}`}>Live Classes</Link>
            <Link to="/dictionary" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/dictionary")}`}>Dictionary</Link>

            {user && (
              <>
                <Link to="/my-courses" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/my-courses")}`}>My Courses</Link>
                <Link to="/flashcards" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/flashcards")}`}>Flashcards</Link>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className={`block ${navLinkClass("/profile")}`}>Profile Settings</Link>
              </>
            )}

            {user?.role === "admin" && (
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50 rounded-lg">Admin</Link>
            )}

            <div className="border-t border-slate-200 pt-3 mt-3">
              {user ? (
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50 rounded-lg"
                >
                  Sign Out
                </button>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block text-center btn-primary text-sm">Get Started</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;