import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserContext, UserProvider } from "./context/UserContext";
import { WorkoutProvider } from "./context/WorkoutContext";
import NavBar from "./components/NavBar";
import BottomNav from "./components/BottomNav";
import OnboardingModal from "./components/OnboardingModal";
import HomeScreen from "./pages/HomeScreen";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddWorkout from "./pages/AddWorkout";
import ProfileScreen from "./pages/ProfileScreen";
import WorkoutDetails from "./pages/WorkoutDetails";
import WorkoutHistory from "./pages/WorkoutHistory";
import WorkoutsPage from "./pages/WorkoutsPage";
import NutritionPage from "./pages/NutritionPage";
import ProgressPage from "./pages/ProgressPage";
import PrivateRoute from "./components/PrivateRoute";

const AppContent = () => {
  const { user, onboardingComplete, theme } = useContext(UserContext);
  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}>
      <NavBar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/workouts" element={<WorkoutsPage />} />
          <Route path="/nutrition" element={<NutritionPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/add" element={<AddWorkout />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/workout/:id" element={<WorkoutDetails />} />
          <Route path="/history" element={<WorkoutHistory />} />
        </Route>
      </Routes>

      <footer className={`pb-24 text-center text-xs md:pb-6 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p>Developed by Kuldeep Vishwas</p>
          <p>All rights reserved</p>
          <a href="mailto:kuldeepvishwas590@gmail.com" className="text-emerald-400 hover:underline">
            kuldeepvishwas590@gmail.com
          </a>
        </div>
      </footer>

      {user && !onboardingComplete && <OnboardingModal />}
      {user && <BottomNav />}
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <UserProvider>
      <WorkoutProvider>
        <AppContent />
      </WorkoutProvider>
    </UserProvider>
  </BrowserRouter>
);

export default App;
