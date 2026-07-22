import React, { useContext, useEffect, useState } from 'react';
import { WorkoutContext } from '../context/WorkoutContext';
import { UserContext } from '../context/UserContext';
import {
  FaRunning,
  FaFire,
  FaTrophy,
  FaTint,
  FaBolt,
  FaArrowRight,
  FaTimes,
} from 'react-icons/fa';

const HomeScreen = () => {
  const { workouts, addWorkout } = useContext(WorkoutContext);
  const { profile, updateProfile } = useContext(UserContext);

  const [quickAction, setQuickAction] = useState(null);
  const [mealForm, setMealForm] = useState({ name: '', calories: '', mealType: 'Breakfast' });
  const [workoutForm, setWorkoutForm] = useState({ type: 'Cardio', duration: '20', calories: '180' });
  const [weightForm, setWeightForm] = useState('');
  const [mealEntries, setMealEntries] = useState(() => {
    const stored = localStorage.getItem('GoFitMeals');
    return stored ? JSON.parse(stored) : [];
  });
  const [weightEntries, setWeightEntries] = useState(() => {
    const stored = localStorage.getItem('GoFitWeights');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('GoFitMeals', JSON.stringify(mealEntries));
  }, [mealEntries]);

  useEffect(() => {
    localStorage.setItem('GoFitWeights', JSON.stringify(weightEntries));
  }, [weightEntries]);

  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);
  const totalTime = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
  const intakeCalories = mealEntries.reduce((sum, meal) => sum + Number(meal.calories || 0), 0);
  const latestWeight = weightEntries.length > 0
    ? weightEntries[weightEntries.length - 1].value
    : Number(profile.weight || 0);
  const lastWeightChange = weightEntries.length > 1
    ? weightEntries[weightEntries.length - 1].value - weightEntries[weightEntries.length - 2].value
    : 0;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleMealSubmit = (e) => {
    e.preventDefault();
    if (!mealForm.name || !mealForm.calories) return;

    setMealEntries((prev) => [
      {
        id: Date.now(),
        name: mealForm.name,
        calories: Number(mealForm.calories),
        mealType: mealForm.mealType,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
    setMealForm({ name: '', calories: '', mealType: 'Breakfast' });
    setQuickAction(null);
  };

  const handleWorkoutSubmit = async (e) => {
    e.preventDefault();
    await addWorkout({
      type: workoutForm.type,
      duration: Number(workoutForm.duration),
      calories: Number(workoutForm.calories),
    });
    setWorkoutForm({ type: 'Cardio', duration: '20', calories: '180' });
    setQuickAction(null);
  };

  const handleWeightSubmit = (e) => {
    e.preventDefault();
    if (!weightForm) return;

    const value = Number(weightForm);
    if (Number.isNaN(value)) return;

    const nextEntry = {
      id: Date.now(),
      value,
      date: new Date().toLocaleDateString(),
    };

    setWeightEntries((prev) => [...prev, nextEntry]);
    updateProfile({ weight: String(value) });
    setWeightForm('');
    setQuickAction(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 pb-24 pt-6 text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-500/10 p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-300">{greeting()},</p>
              <h1 className="mt-1 text-3xl font-semibold">Meganthan</h1>
              <p className="mt-2 text-sm text-slate-400">“Discipline builds the future you want.”</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
              {profile.goal}
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Calories</p>
              <FaFire className="text-rose-400" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{intakeCalories}</p>
            <p className="mt-1 text-sm text-slate-400">Goal 2,300</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Water</p>
              <FaTint className="text-cyan-400" />
            </div>
            <p className="mt-3 text-3xl font-semibold">2.1L</p>
            <p className="mt-1 text-sm text-slate-400">6 glasses left</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Steps</p>
              <FaRunning className="text-emerald-400" />
            </div>
            <p className="mt-3 text-3xl font-semibold">8,420</p>
            <p className="mt-1 text-sm text-slate-400">Goal 10,000</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Streak</p>
              <FaTrophy className="text-yellow-400" />
            </div>
            <p className="mt-3 text-3xl font-semibold">12 days</p>
            <p className="mt-1 text-sm text-slate-400">Keep it going</p>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Workout summary</h2>
              <button className="text-sm text-cyan-300">This week</button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Sessions</p>
                <p className="mt-1 text-2xl font-semibold">{totalWorkouts}</p>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Minutes</p>
                <p className="mt-1 text-2xl font-semibold">{totalTime}</p>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Calories</p>
                <p className="mt-1 text-2xl font-semibold">{totalCalories}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 p-5 text-slate-950">
            <p className="text-sm font-medium">Today’s focus</p>
            <h3 className="mt-1 text-2xl font-semibold">Cardio + core</h3>
            <button
              type="button"
              onClick={() => setQuickAction('workout')}
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
            >
              Start workout <FaArrowRight />
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Quick actions</h3>
            <FaBolt className="text-yellow-400" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <button type="button" onClick={() => setQuickAction('meal')} className="rounded-2xl bg-slate-950 p-4 text-left">Log meal</button>
            <button type="button" onClick={() => setQuickAction('workout')} className="rounded-2xl bg-slate-950 p-4 text-left">Start workout</button>
            <button type="button" onClick={() => setQuickAction('weight')} className="rounded-2xl bg-slate-950 p-4 text-left">Track weight</button>
          </div>
        </section>

        {quickAction && (
          <section className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold capitalize">{quickAction === 'meal' ? 'Log meal' : quickAction === 'workout' ? 'Start workout' : 'Track weight'}</h3>
                <button type="button" onClick={() => setQuickAction(null)}>
                  <FaTimes />
                </button>
              </div>

              {quickAction === 'meal' && (
                <form onSubmit={handleMealSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={mealForm.name}
                    onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })}
                    placeholder="Meal name"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <select
                    value={mealForm.mealType}
                    onChange={(e) => setMealForm({ ...mealForm, mealType: e.target.value })}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                  >
                    <option>Breakfast</option>
                    <option>Lunch</option>
                    <option>Dinner</option>
                    <option>Snack</option>
                  </select>
                  <input
                    type="number"
                    value={mealForm.calories}
                    onChange={(e) => setMealForm({ ...mealForm, calories: e.target.value })}
                    placeholder="Calories"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-semibold text-slate-950">Save meal</button>
                </form>
              )}

              {quickAction === 'workout' && (
                <form onSubmit={handleWorkoutSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={workoutForm.type}
                    onChange={(e) => setWorkoutForm({ ...workoutForm, type: e.target.value })}
                    placeholder="Workout name"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <input
                    type="number"
                    value={workoutForm.duration}
                    onChange={(e) => setWorkoutForm({ ...workoutForm, duration: e.target.value })}
                    placeholder="Duration (min)"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <input
                    type="number"
                    value={workoutForm.calories}
                    onChange={(e) => setWorkoutForm({ ...workoutForm, calories: e.target.value })}
                    placeholder="Calories burned"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-semibold text-slate-950">Save workout</button>
                </form>
              )}

              {quickAction === 'weight' && (
                <form onSubmit={handleWeightSubmit} className="mt-4 space-y-3">
                  <input
                    type="number"
                    step="0.1"
                    value={weightForm}
                    onChange={(e) => setWeightForm(e.target.value)}
                    placeholder="Current weight (kg)"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"
                    required
                  />
                  <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-semibold text-slate-950">Save weight</button>
                </form>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
