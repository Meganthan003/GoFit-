import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import {
  FaHome,
  FaDumbbell,
  FaAppleAlt,
  FaChartLine,
  FaUser,
} from 'react-icons/fa';

const navItems = [
  { to: '/', label: 'Home', icon: FaHome },
  { to: '/workouts', label: 'Workouts', icon: FaDumbbell },
  { to: '/nutrition', label: 'Nutrition', icon: FaAppleAlt },
  { to: '/progress', label: 'Progress', icon: FaChartLine },
  { to: '/profile', label: 'Profile', icon: FaUser },
];

const BottomNav = () => {
  const { theme } = useContext(UserContext);
  const isDark = theme === 'dark';

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-xl ${isDark ? 'border-slate-800/80 bg-slate-950/90' : 'border-slate-200 bg-white/90'}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center rounded-2xl px-1 py-2 text-[11px] transition ${
                isActive
                  ? 'text-emerald-400'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
              }`
            }
          >
            <Icon className="mb-1 text-base" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
