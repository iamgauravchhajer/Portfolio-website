import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import Home from './pages/Home';
import ProtectedRoute from './components/admin/ProtectedRoute';

const Releases = React.lazy(() => import('./pages/Releases'));
const Login = React.lazy(() => import('./components/admin/Login'));
const AdminDashboard = React.lazy(() => import('./components/admin/AdminDashboard'));

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <Router>
      <div className="app-container">
        <React.Suspense fallback={
          <div style={{ height: '100vh', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#050505' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '3px solid rgba(255, 172, 28, 0.15)',
              borderTop: '3px solid #FFAC1C',
              animation: 'spin 0.8s linear infinite',
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/releases" element={<Releases />} />
            <Route
              path="/master"
              element={
                <ProtectedRoute user={user}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </React.Suspense>
      </div>
    </Router>
  );
};

export default App;