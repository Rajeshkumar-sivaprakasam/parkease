import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import Toast from './components/common/Toast';
import { useAppSelector } from './store/hooks';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

// App Routes Component
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

// Theme Wrapper Component
const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const { colorTheme, theme } = useAppSelector((state) => state.ui);
  
  // Apply dark mode class to html element
  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className={`min-h-screen transition-colors duration-300 theme-${colorTheme}`}>
      {children}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <ThemeWrapper>
          <AppRoutes />
          <Toast />
        </ThemeWrapper>
      </Router>
    </Provider>
  );
}

export default App;
