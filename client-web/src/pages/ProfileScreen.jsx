import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { FaMoon, FaSun, FaSignOutAlt } from 'react-icons/fa';

const ProfileScreen = () => {
  const { user, profile, theme, toggleTheme, logout } = useContext(UserContext);
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen px-4 pb-24 pt-6 ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className="mx-auto max-w-4xl space-y-6">
        <section className={`rounded-3xl border p-6 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Profile</p>
              <h2 className="mt-1 text-3xl font-semibold">{user?.name || 'Athlete'}</h2>
            </div>
            <button
              onClick={toggleTheme}
              className={`rounded-2xl p-3 ${isDark ? 'bg-slate-950 text-slate-200' : 'bg-slate-100 text-slate-700'}`}
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Email</p>
              <p className="mt-1 font-medium">{user?.email}</p>
            </div>
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Goal</p>
              <p className="mt-1 font-medium">{profile.goal}</p>
            </div>
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Weight</p>
              <p className="mt-1 font-medium">{profile.weight} kg</p>
            </div>
            <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Height</p>
              <p className="mt-1 font-medium">{profile.height} cm</p>
            </div>
          </div>
        </section>

        <button
          onClick={logout}
          className={`flex w-full items-center justify-center gap-2 rounded-3xl px-4 py-3 ${isDark ? 'bg-red-500/10 text-red-300' : 'bg-red-50 text-red-600'}`}
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
