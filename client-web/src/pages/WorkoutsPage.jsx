import React, { useContext, useMemo, useState } from 'react';
import { WorkoutContext } from '../context/WorkoutContext';
import { FaFire, FaClock, FaDumbbell, FaStar, FaPlay } from 'react-icons/fa';

const categories = [
  { label: 'All', color: 'from-slate-500 to-slate-400' },
  { label: 'Weight loss', color: 'from-rose-500 to-orange-400' },
  { label: 'Muscle gain', color: 'from-cyan-500 to-blue-500' },
  { label: 'Strength', color: 'from-emerald-500 to-lime-500' },
  { label: 'Flexibility', color: 'from-violet-500 to-fuchsia-500' },
  { label: 'Endurance', color: 'from-sky-500 to-cyan-400' },
];

const plans = [
  { name: 'Beginner', duration: '15 min', difficulty: 'Easy', focus: 'Mobility + light cardio' },
  { name: 'Intermediate', duration: '30 min', difficulty: 'Moderate', focus: 'Strength + endurance' },
  { name: 'Advanced', duration: '45 min', difficulty: 'Hard', focus: 'Power + HIIT' },
];

const exerciseCards = [
  { name: 'Squats', sets: '3 sets', reps: '12 reps', goal: 'Strength' },
  { name: 'Push-ups', sets: '4 sets', reps: '10 reps', goal: 'Muscle gain' },
  { name: 'Plank', sets: '3 sets', reps: '45 sec', goal: 'Core' },
];

const WorkoutsPage = () => {
  const { workouts, addWorkout } = useContext(WorkoutContext);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlan, setSelectedPlan] = useState('Beginner');

  const filteredWorkouts = useMemo(() => {
    if (selectedCategory === 'All') return workouts;
    return workouts.filter(
      (workout) => workout.goal === selectedCategory || workout.type.includes(selectedCategory)
    );
  }, [selectedCategory, workouts]);

  const activePlan = plans.find((plan) => plan.name === selectedPlan) || plans[0];

  const handleQuickStart = async (exercise) => {
    const workoutPayload = {
      type: exercise.name,
      duration: 15,
      calories: exercise.name === 'Plank' ? 70 : exercise.name === 'Push-ups' ? 120 : 95,
      goal: exercise.goal,
      difficulty: activePlan.difficulty,
      sets: exercise.sets,
      reps: exercise.reps,
      rest: '30s',
      instructions: `${exercise.name} routine for ${activePlan.focus}`,
    };

    await addWorkout(workoutPayload);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 pb-24 pt-6 text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 p-6 text-slate-950">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Today’s plan</p>
              <h2 className="mt-1 text-3xl font-semibold">{activePlan.focus}</h2>
            </div>
            <div className="rounded-2xl bg-slate-950/10 px-4 py-2 text-sm font-semibold">{filteredWorkouts.length} workouts</div>
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Workout goals</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-6">
            {categories.map((category) => (
              <button
                key={category.label}
                type="button"
                onClick={() => setSelectedCategory(category.label)}
                className={`rounded-2xl bg-gradient-to-r ${category.color} p-[1px] ${
                  selectedCategory === category.label ? 'ring-2 ring-emerald-400' : ''
                }`}
              >
                <span className="flex h-full items-center justify-center rounded-[15px] bg-slate-950 px-3 py-3 text-sm font-medium text-white">
                  {category.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recommended workouts</h3>
              <FaDumbbell className="text-emerald-400" />
            </div>
            <div className="mt-4 space-y-3">
              {filteredWorkouts.slice(0, 5).map((workout) => (
                <div key={workout._id} className="flex items-center justify-between rounded-2xl bg-slate-950 p-4">
                  <div>
                    <p className="font-medium">{workout.type}</p>
                    <p className="text-sm text-slate-400">{workout.goal || 'General'} • {workout.difficulty || 'Beginner'}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="flex items-center gap-1"><FaClock /> {workout.duration}m</span>
                    <span className="flex items-center gap-1"><FaFire className="text-rose-400" /> {workout.calories}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="text-lg font-semibold">Plans</h3>
            <div className="mt-4 space-y-3">
              {plans.map((plan) => (
                <button
                  key={plan.name}
                  type="button"
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full rounded-2xl bg-slate-950 p-4 text-left ${
                    selectedPlan === plan.name ? 'ring-1 ring-emerald-400' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{plan.name}</p>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">{plan.difficulty}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{plan.duration} • {plan.focus}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Popular exercises</h3>
            <FaStar className="text-yellow-400" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {exerciseCards.map((exercise) => (
              <button
                key={exercise.name}
                type="button"
                onClick={() => handleQuickStart(exercise)}
                className="rounded-2xl bg-slate-950 p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium">{exercise.name}</p>
                  <FaPlay className="text-cyan-400" />
                </div>
                <p className="mt-1 text-sm text-slate-400">{exercise.sets} • {exercise.reps}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default WorkoutsPage;
