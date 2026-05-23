import { useState } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { Shield, Search, Trash2, UserCheck, AlertTriangle, RefreshCw, Radio } from "lucide-react";

export default function AdminPanel() {
  const { 
    currentUser, 
    userProfile, 
    adminUsers, 
    adminLoading, 
    changeUserRole, 
    deleteUserByAdmin 
  } = useFirebase();

  const [searchQuery, setSearchQuery] = useState("");
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);

  if (userProfile?.role !== "admin") {
    return (
      <section className="py-10 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-955/20 text-blue-600 dark:text-blue-400 border border-blue-105 dark:border-blue-900/30 mb-3">
            <Shield className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">System Administration Console</h3>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-450 max-w-lg mx-auto leading-relaxed">
            Database privilege elevation and secure account deletion panels are reserved for administrators. Log in using the primary bootstrapped account <strong className="font-mono font-bold text-blue-650 dark:text-blue-400 px-1 py-0.5 bg-slate-100 dark:bg-slate-950 rounded">akhil.01.11.2005@gmail.com</strong> via Google Auth to assume administrator capabilities.
          </p>
        </div>
      </section>
    );
  }

  // Filter users by name or email
  const filteredUsers = adminUsers.filter(u => 
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRoleToggle = async (targetUser: any) => {
    // Prevent self-demotion
    if (targetUser.userId === currentUser?.uid) {
      alert("Demotion Lock: You cannot revoke admin permissions from your own session.");
      return;
    }

    // Prevent demoting primary bootstrapped email
    if (targetUser.email === "akhil.01.11.2005@gmail.com") {
      alert("Action Denied: The primary bootstrapped administrator account cannot be modified.");
      return;
    }

    const nextRole = targetUser.role === "admin" ? "user" : "admin";
    
    setUpdatingUserId(targetUser.userId);
    try {
      await changeUserRole(targetUser.userId, nextRole);
    } catch (err: any) {
      console.error(err);
      alert("Failed updating privilege: " + err.message);
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleDeleteUser = async (targetUser: any) => {
    // Prevent deleting self
    if (targetUser.userId === currentUser?.uid) {
      alert("Action Denied: You cannot delete your own session.");
      return;
    }

    // Prevent deleting primary bootstrapped email
    if (targetUser.email === "akhil.01.11.2005@gmail.com") {
      alert("Action Denied: The primary bootstrapped administrator account cannot be deleted.");
      return;
    }

    if (!confirm(`Are you completely sure you want to permanently delete profile "${targetUser.name}"?`)) {
      return;
    }

    setDeletingUserId(targetUser.userId);
    try {
      await deleteUserByAdmin(targetUser.userId);
    } catch (err: any) {
      console.error(err);
      alert("Delete operation rejected: " + err.message);
    } finally {
      setDeletingUserId(null);
    }
  };

  return (
    <section 
      id="admin-panel" 
      className="py-16 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="text-left">
            <span className="px-2.5 py-1 bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 mb-3">
              <Shield className="h-3.5 w-3.5" />
              Administrative Core
            </span>
            <h2 className="text-3xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              User Management Console
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Audits database user profiles, overrides privileges, and handles secure registrations.
            </p>
          </div>

          {/* Sync status or telemetry */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-955/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-lg self-start md:self-end">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            Live Sync with Firestore
          </div>
        </div>

        {/* Console Controls / Bento Search */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Quick Stat: Registered Count */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-850 shadow-sm text-left">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wilder">Total Saved Accounts</span>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {adminUsers.length}
            </p>
          </div>

          {/* Search Box */}
          <div className="md:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-850 shadow-sm flex items-center justify-between">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Query profiles by name string or email identifier..."
                className="w-full text-sm pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 shadow-xl overflow-hidden">
          {adminLoading && adminUsers.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
              <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
              <p className="text-xs font-semibold">Streaming accounts from Firestore...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-20 text-center text-slate-400 space-y-2">
              <AlertTriangle className="h-8 w-8 mx-auto text-amber-500" />
              <p className="text-xs font-semibold">No matching profiles found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-150 dark:border-slate-805 text-[11px] font-bold font-mono text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6">User Profile</th>
                    <th className="py-4 px-6">Registered Email</th>
                    <th className="py-4 px-6">Account ID / UID</th>
                    <th className="py-4 px-6">System Role</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-805">
                  {filteredUsers.map((user) => {
                    const isCurrentUser = user.userId === currentUser?.uid;
                    const isPrimaryAdmin = user.email === "akhil.01.11.2005@gmail.com";
                    
                    return (
                      <tr 
                        key={user.userId} 
                        className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-all"
                      >
                        {/* Photo + Name */}
                        <td className="py-4 px-6 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0 border border-slate-200 dark:border-slate-700">
                            {user.name ? user.name.charAt(0).toUpperCase() : "P"}
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-900 dark:text-white block leading-tight">
                              {user.name || "Default Profile"}
                            </span>
                            {isCurrentUser && (
                              <span className="text-[9px] font-bold font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-0.5 block">
                                Your Session
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Email */}
                        <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-300">
                          {user.email}
                        </td>

                        {/* UID */}
                        <td className="py-4 px-6 font-mono text-xs text-slate-400">
                          {user.userId}
                        </td>

                        {/* Role Switcher */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            {user.role === "admin" ? (
                              <span className="px-2.5 py-1 bg-rose-50 text-rose-600 dark:bg-rose-955/20 dark:text-rose-400 rounded-lg text-xs font-semibold flex items-center gap-1">
                                <Shield className="h-3 w-3" />
                                Admin
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 dark:bg-slate-850 dark:text-slate-400 rounded-lg text-xs font-semibold flex items-center gap-1">
                                <UserCheck className="h-3 w-3" />
                                Standard
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex gap-2">
                            {/* Role Toggle Trigger */}
                            <button
                              disabled={updatingUserId === user.userId || isCurrentUser || isPrimaryAdmin}
                              onClick={() => handleRoleToggle(user)}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer border transition-all ${
                                isCurrentUser || isPrimaryAdmin
                                  ? "bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-700 border-slate-150 dark:border-slate-850 cursor-not-allowed"
                                  : "bg-white hover:bg-slate-50 dark:bg-slate-850 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 border-slate-300/80 dark:border-slate-700 hover:scale-[1.02] active:scale-98"
                              }`}
                            >
                              {updatingUserId === user.userId 
                                ? "Saving..." 
                                : `Make ${user.role === "admin" ? "Standard" : "Admin"}`}
                            </button>

                            {/* Secure User Deletion */}
                            <button
                              disabled={deletingUserId === user.userId || isCurrentUser || isPrimaryAdmin}
                              onClick={() => handleDeleteUser(user)}
                              className={`p-1.5 rounded-lg cursor-pointer transition-all border ${
                                isCurrentUser || isPrimaryAdmin
                                  ? "bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-700 border-slate-200 dark:border-slate-850 cursor-not-allowed text-slate-300 dark:text-slate-855"
                                  : "bg-red-50 hover:bg-red-100 dark:bg-red-955/10 dark:hover:bg-red-955/35 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/50 hover:scale-105 active:scale-95"
                              }`}
                              title="Delete user profile"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
