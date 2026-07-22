import React, { useEffect, useMemo, useState } from 'react';
import { FaGlassWhiskey, FaFire, FaAppleAlt, FaTint, FaTimes } from 'react-icons/fa';

const sampleMeals = [
  { id: 1, name: 'Greek Yogurt Bowl', mealType: 'Breakfast', calories: 320, protein: 24, carbs: 18, fat: 14 },
  { id: 2, name: 'Chicken Salad Wrap', mealType: 'Lunch', calories: 410, protein: 35, carbs: 28, fat: 16 },
  { id: 3, name: 'Salmon Rice Plate', mealType: 'Dinner', calories: 540, protein: 42, carbs: 35, fat: 21 },
];

const NutritionPage = () => {
  const [meals, setMeals] = useState(() => {
    const stored = localStorage.getItem('GoFitMeals');
    return stored ? JSON.parse(stored) : sampleMeals;
  });
  const [showForm, setShowForm] = useState(false);
  const [mealForm, setMealForm] = useState({
    name: '',
    calories: '',
    mealType: 'Breakfast',
  });

  useEffect(() => {
    localStorage.setItem('GoFitMeals', JSON.stringify(meals));
  }, [meals]);

  const totals = useMemo(() => {
    const totalCalories = meals.reduce((sum, meal) => sum + Number(meal.calories || 0), 0);
    const totalProtein = meals.reduce((sum, meal) => sum + Number(meal.protein || 0), 0);
    const totalCarbs = meals.reduce((sum, meal) => sum + Number(meal.carbs || 0), 0);
    const totalFat = meals.reduce((sum, meal) => sum + Number(meal.fat || 0), 0);

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
    };
  }, [meals]);

  const handleAddMeal = (e) => {
    e.preventDefault();
    if (!mealForm.name || !mealForm.calories) return;

    setMeals((prev) => [
      {
        id: Date.now(),
        name: mealForm.name,
        mealType: mealForm.mealType,
        calories: Number(mealForm.calories),
        protein: Math.round(Number(mealForm.calories) * 0.18) / 4,
        carbs: Math.round(Number(mealForm.calories) * 0.3) / 4,
        fat: Math.round(Number(mealForm.calories) * 0.18) / 9,
      },
      ...prev,
    ]);

    setMealForm({ name: '', calories: '', mealType: 'Breakfast' });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 pb-24 pt-6 text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 p-6 text-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Today’s nutrition</p>
              <h2 className="mt-1 text-3xl font-semibold">{totals.totalCalories} kcal</h2>
            </div>
            <div className="rounded-2xl bg-slate-950/10 px-4 py-2 text-sm font-semibold">Goal 2,100</div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Protein</p>
            <div className="mt-2 flex items-center gap-2">
              <FaFire className="text-emerald-400" />
              <span className="text-2xl font-semibold">{Math.round(totals.totalProtein)}g</span>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Carbs</p>
            <div className="mt-2 flex items-center gap-2">
              <FaAppleAlt className="text-cyan-400" />
              <span className="text-2xl font-semibold">{Math.round(totals.totalCarbs)}g</span>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Hydration</p>
            <div className="mt-2 flex items-center gap-2">
              <FaTint className="text-blue-400" />
              <span className="text-2xl font-semibold">2.1L</span>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Meal log</h3>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              + Add meal
            </button>
          </div>
          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="flex items-center justify-between rounded-2xl bg-slate-950 p-4">
                <div>
                  <p className="font-medium">{meal.name}</p>
                  <p className="text-sm text-slate-400">{meal.mealType || meal.time}</p>
                </div>
                <div className="text-right text-sm text-slate-300">
                  <p>{meal.calories} kcal</p>
                  <p>{Math.round(meal.protein || 0)}g protein</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {showForm && (
          <section className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Add meal</h3>
                <button type="button" onClick={() => setShowForm(false)}>
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleAddMeal} className="mt-4 space-y-3">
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
                <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-3 font-semibold text-slate-950">
                  Save meal
                </button>
              </form>
            </div>
          </section>
        )}

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Hydration reminder</h3>
            <FaGlassWhiskey className="text-cyan-400" />
          </div>
          <div className="mt-4 h-3 w-full rounded-full bg-slate-800">
            <div className="h-3 w-3/4 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500" />
          </div>
          <p className="mt-2 text-sm text-slate-400">You have 6 glasses left today.</p>
        </section>
      </div>
    </div>
  );
};

export default NutritionPage;
