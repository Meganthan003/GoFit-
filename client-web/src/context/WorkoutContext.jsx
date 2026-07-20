import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const WorkoutContext = createContext();

const sampleWorkouts = [
  {
    _id: 'sample-1',
    type: 'Morning Run',
    duration: 25,
    calories: 210,
    date: '2026-06-22T07:00:00.000Z',
    goal: 'Endurance',
    difficulty: 'Beginner',
    sets: '3',
    reps: '10 min',
    rest: '30s',
  },
  {
    _id: 'sample-2',
    type: 'Strength Circuit',
    duration: 40,
    calories: 310,
    date: '2026-06-20T18:30:00.000Z',
    goal: 'Strength',
    difficulty: 'Intermediate',
    sets: '4',
    reps: '8-12',
    rest: '60s',
  },
  {
    _id: 'sample-3',
    type: 'Yoga Flow',
    duration: 20,
    calories: 120,
    date: '2026-06-18T06:45:00.000Z',
    goal: 'Flexibility',
    difficulty: 'Beginner',
    sets: '3',
    reps: '12',
    rest: '20s',
  },
];

export const WorkoutProvider = ({ children }) => {
  const [workouts, setWorkouts] = useState(sampleWorkouts);

  const fetchWorkouts = async () => {
    try {
      const { data } = await API.get('/workouts');
      if (Array.isArray(data) && data.length > 0) {
        setWorkouts(data);
      }
    } catch (error) {
      console.warn('Using sample workout data because API is unavailable:', error.message);
      setWorkouts(sampleWorkouts);
    }
  };

  const addWorkout = async (workout) => {
    try {
      const { data } = await API.post('/workouts', workout);
      setWorkouts((prev) => [data, ...prev]);
    } catch (error) {
      const fallbackWorkout = {
        ...workout,
        _id: `local-${Date.now()}`,
        date: new Date().toISOString(),
      };
      setWorkouts((prev) => [fallbackWorkout, ...prev]);
    }
  };

  const deleteWorkout = async (id) => {
    try {
      await API.delete(`/workouts/${id}`);
    } catch (error) {
      console.warn('Delete request failed, removing locally instead.', error.message);
    }
    setWorkouts((prev) => prev.filter((w) => w._id !== id));
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  return (
    <WorkoutContext.Provider value={{ workouts, addWorkout, deleteWorkout }}>
      {children}
    </WorkoutContext.Provider>
  );
};
