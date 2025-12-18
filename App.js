import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { useAuthStore } from './stores/auth.store';

// Импортируем ВСЕ страницы
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import StatisticsPage from './pages/Statistics/StatisticsPage';
import WorkoutsPage from './pages/Workouts/WorkoutsPage';
import ActiveWorkoutPage from './pages/Workouts/ActiveWorkoutPage';
import ProfilePage from './pages/Profile/ProfilePage';
import GoalsPage from './pages/Goals/GoalsPage';
import NotificationsPage from './pages/Notifications/NotificationsPage';

// Защищенный роут
const PrivateRoute = ({ children }) => {
  const { token } = useAuthStore();
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Публичные маршруты */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          
          {/* Защищенные маршруты */}
          <Route path="dashboard" element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          } />
          <Route path="statistics" element={
            <PrivateRoute>
              <StatisticsPage />
            </PrivateRoute>
          } />
          <Route path="workouts" element={
            <PrivateRoute>
              <WorkoutsPage />
            </PrivateRoute>
          } />
          <Route path="workouts/active" element={
            <PrivateRoute>
              <ActiveWorkoutPage />
            </PrivateRoute>
          } />
          <Route path="profile" element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          } />
          <Route path="goals" element={
            <PrivateRoute>
              <GoalsPage />
            </PrivateRoute>
          } />
          <Route path="notifications" element={
            <PrivateRoute>
              <NotificationsPage />
            </PrivateRoute>
          } />
          
          {/* Перенаправление */}
          <Route index element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;