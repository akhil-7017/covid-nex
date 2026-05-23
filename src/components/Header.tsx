import { useState, useEffect } from "react";
import { ShieldCheck, Sun, Moon, Menu, X, MessageSquare, LogIn, LogOut, User, Shield, Check, Edit2 } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";

interface HeaderProps {
  onOpenChat: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({ onOpenChat, darkMode, setDarkMode }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [editNameMode, setEditNameMode] = useState(false);
  const [tempName, setTempName] = useState("");

  const { currentUser, userProfile, loginWithGoogle, logout, updateProfileName } = useFirebase();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize display name in state when edit modal triggers
  useEffect(() => {
    if (userProfile) {
      setTempName(userProfile.name);
    }
  }, [userProfile]);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleSaveName = async () => {
    if (!tempName.trim()) return;
    try {
      await updateProfileName(tempName.trim());
      setEditNameMode(false);
    } catch (err) {
      console.error(err);
    }
  };

  const navLinks = [
    { name: "Overview", id: "about" },
    { name: "Prevention", id: "prevention" },
    { name: "Live Stats", id: "stats" },
    { name: "Vaccination", id: "vaccines" },
    { name: "Self-Check", id: "quiz" },
    { name: "Hospitals", id: "emergency" },
    { name: "News", id: "news" },
  ];

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-md py-3 border-b border-slate-100 dark:border-slate-800"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110">
              <ShieldCheck className="h-6 w-6" id="logo-icon" />
            </div>
            <div>
              <span className="text-xl font-bold font-sans tracking-tight text-slate-900 dark:text-white block leading-tight">
                ViraDefend
              </span>
              <span className="text-[10px] font-semibold font-mono tracking-widest text-blue-600 dark:text-blue-400 block uppercase">
                COVID-19 Safety Hub
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Block */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleScrollTo(link.id)}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-355 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-855 transition-all duration-250 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action Row */}
          <div className="flex items-center gap-3">
            {/* Quick Assistant Call */}
            <button
              id="ai-assist-header-btn"
              onClick={onOpenChat}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/20 rounded-lg cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              AI Diagnosis Guidance
            </button>

            {/* User Logins & Settings */}
            {currentUser ? (
              <div className="relative">
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="p-1 px-1.5 rounded-xl border border-slate-250 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 bg-white dark:bg-slate-850 text-slate-800 dark:text-white flex items-center gap-2 cursor-pointer transition-all active:scale-98 select-none"
                >
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt={userProfile?.name || "User"}
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-full shrink-0 border border-slate-100"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">
                      {(userProfile?.name || "U").charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-semibold max-w-[80px] truncate hidden md:inline-block leading-none">
                    {userProfile?.name || "Patient"}
                  </span>
                </button>

                {dropdownOpen && (
                  <div 
                    id="user-profile-dropdown"
                    className="absolute right-0 mt-2.5 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 p-4 space-y-4 animate-fade-in"
                  >
                    {/* User Metadata */}
                    <div className="space-y-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Active Account</span>
                        {userProfile?.role === "admin" && (
                          <span className="px-1.5 py-0.5 bg-rose-50 text-rose-600 dark:bg-rose-955 dark:text-rose-400 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                            <Shield className="h-2.5 w-2.5" />
                            Admin
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                        {userProfile?.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 truncate">
                        {userProfile?.email}
                      </p>
                    </div>

                    {/* Offline-Editable Profile Field */}
                    <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block text-left">Edit Profile Name</span>
                      
                      {editNameMode ? (
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            maxLength={25}
                            value={tempName}
                            onChange={(e) => setTempName(e.target.value)}
                            className="w-full text-xs p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg focus:outline-none"
                          />
                          <button
                            onClick={handleSaveName}
                            className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                            title="Save display name"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setEditNameMode(true)}
                          className="w-full text-left p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-350 flex items-center justify-between cursor-pointer border border-transparent hover:border-slate-200"
                        >
                          Change Display Name
                          <Edit2 className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                      )}
                    </div>

                    {/* Navigation Buttons inside dropdown */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {userProfile?.role === "admin" && (
                        <button
                          onClick={() => {
                            setDropdownOpen(false);
                            handleScrollTo("admin-panel");
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded-xl transition cursor-pointer flex items-center gap-2"
                        >
                          <Shield className="h-3.5 w-3.5" />
                          Admin user management
                        </button>
                      )}

                      <button
                        onClick={async () => {
                          setDropdownOpen(false);
                          await logout();
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl transition cursor-pointer flex items-center gap-2"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Log Out Session
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="header-sign-in-btn"
                onClick={loginWithGoogle}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-white border border-slate-250 hover:border-slate-350 dark:border-slate-800 dark:hover:border-slate-700 bg-white dark:bg-slate-850 active:scale-95 transition-all shadow-xs rounded-lg cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </button>
            )}

            {/* Dark Mode Dial */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle Theme Schema"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-pane" className="lg:hidden fixed inset-x-0 top-[65px] bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl transition-all p-4 z-50">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                onClick={() => handleScrollTo(link.id)}
                className="w-full text-left px-4 py-3 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}

            {currentUser && userProfile?.role === "admin" && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleScrollTo("admin-panel");
                }}
                className="w-full text-left px-4 py-3 text-base font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded-lg transition"
              >
                🛡️ Admin control panel
              </button>
            )}

            {currentUser ? (
              <button
                onClick={async () => {
                  setMobileMenuOpen(false);
                  await logout();
                }}
                className="w-full text-left px-4 py-3 text-base font-semibold text-red-650 dark:text-red-400 hover:bg-rose-50/50 rounded-lg transition"
              >
                Log Out Account
              </button>
            ) : (
              <button
                onClick={async () => {
                  setMobileMenuOpen(false);
                  await loginWithGoogle();
                }}
                className="w-full text-left px-4 py-3 text-base font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50/50 rounded-lg transition"
              >
                Sign In with Google
              </button>
            )}

            <button
              id="mobile-ai-assist-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="flex items-center justify-center gap-2 mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              Ask AI COVID Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

