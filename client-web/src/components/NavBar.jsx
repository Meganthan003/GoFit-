import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { FaDumbbell, FaUserCircle } from 'react-icons/fa';

const NavBar = () => {
  const { user, logout, theme } = useContext(UserContext);
  const isDark = theme === 'dark';

  return (
    <nav className={`border-b backdrop-blur-xl ${isDark ? 'border-slate-800 bg-slate-950/90' : 'border-slate-200 bg-white/90'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className={`flex items-center gap-2 text-xl font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950">
            <FaDumbbell />
          </span>
          GoFit
        </Link>

        {user ? (
          <div className="flex items-center gap-2">
            <button
              onClick={logout}
              className={`rounded-2xl px-3 py-2 text-sm ${isDark ? 'bg-red-500/10 text-red-300' : 'bg-red-50 text-red-600'}`}
            >
              Logout
            </button>
            <Link to="/profile" className={`rounded-2xl p-2 ${isDark ? 'bg-slate-900 text-slate-200' : 'bg-slate-100 text-slate-700'}`}>
              <FaUserCircle />
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className={`rounded-2xl px-3 py-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Login</Link>
            <Link to="/register" className="rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
