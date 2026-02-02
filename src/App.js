import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Page Imports
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Help from './pages/Help';
import Notifications from './pages/Notifications';
import Withdraw from './pages/Withdraw';
import PostDetails from './pages/PostDetails';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  
  // We check for the token directly in the render to stay reactive to login/logout
  const token = localStorage.getItem('token');

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#e0c341' },
      background: {
        default: darkMode ? '#121212' : '#f5f5f5',
        paper: darkMode ? '#1e1e1e' : '#ffffff',
      },
    },
    shape: {
      borderRadius: 12, // Modern rounded corners throughout the app
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* PROTECTED ROUTES */}
          {/* Home Feed */}
          <Route path="/" element={token ? <Home /> : <Navigate to="/login" />} />
          
          {/* Profile - Now correctly passes darkMode props and only exists once */}
          <Route 
            path="/profile" 
            element={token ? <Profile darkMode={darkMode} setDarkMode={setDarkMode} /> : <Navigate to="/login" />} 
          />
          
          {/* Support & Help */}
          <Route path="/help" element={token ? <Help /> : <Navigate to="/login" />} />
          
          {/* Alerts */}
          <Route path="/notifications" element={token ? <Notifications /> : <Navigate to="/login" />} />
          
          {/* Finance Section */}
          <Route path="/withdraw" element={token ? <Withdraw /> : <Navigate to="/login" />} />
          
          {/* Specific Post View - Usually protected so users can interact */}
          <Route path="/post/:id" element={token ? <PostDetails /> : <Navigate to="/login" />} />

          {/* CATCH-ALL: Redirects any broken links to Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;


