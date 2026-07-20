import React, { useState } from 'react';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const goals = [
  'Weight loss',
  'Muscle gain',
  'Strength',
  'Flexibility',
  'Endurance',
];

const activityLevels = ['Beginner', 'Light', 'Moderate', 'Active', 'Very Active'];
const diets = ['Balanced', 'High Protein', 'Vegetarian', 'Keto', 'Plant-based'];

const OnboardingModal = () => {
  const { profile, updateProfile, markOnboardingComplete } = useContext(UserContext);
  const [form, setForm] = useState({
    goal: profile.goal || 'Weight loss',
    age: profile.age || '',
    weight: profile.weight || '',
    height: profile.height || '',
    activity: profile.activity || 'Moderate',
    diet: profile.diet || 'Balanced',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
    markOnboardingComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="mb-6">
          <p className="text-sm text-emerald-400">Welcome to Fitly</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">Let’s personalize your plan</h2>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Fitness goal</span>
            <select
              value={form.goal}
              onChange={(e) => handleChange('goal', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
            >
              {goals.map((goal) => (
                <option key={goal}>{goal}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Age</span>
            <input
              type="number"
              value={form.age}
              onChange={(e) => handleChange('age', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
              placeholder="28"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Weight (kg)</span>
            <input
              type="number"
              value={form.weight}
              onChange={(e) => handleChange('weight', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
              placeholder="72"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Height (cm)</span>
            <input
              type="number"
              value={form.height}
              onChange={(e) => handleChange('height', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
              placeholder="176"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Activity level</span>
            <select
              value={form.activity}
              onChange={(e) => handleChange('activity', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
            >
              {activityLevels.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Diet preference</span>
            <select
              value={form.diet}
              onChange={(e) => handleChange('diet', e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-emerald-500"
            >
              {diets.map((diet) => (
                <option key={diet}>{diet}</option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:opacity-90"
          >
            Save preferences
          </button>
        </form>
      </div>
    </div>
  );
};

export default OnboardingModal;
