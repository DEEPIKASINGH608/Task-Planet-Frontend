import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Card } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('https://task-planet-backend-mu.vercel.app/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      // Hard refresh to clear any old state and enter Home
      window.location.href = "/"; 
    } catch (err) {
      alert("Invalid login credentials.");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 15, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="900" sx={{ color: '#e0c341', mb: 3 }}>SocialPlanet</Typography>
        <Card sx={{ p: 4, borderRadius: 4 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>Welcome Back</Typography>
          <TextField fullWidth label="Email" sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField fullWidth label="Password" type="password" sx={{ mb: 3 }} value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button fullWidth variant="contained" sx={{ bgcolor: '#e0c341', py: 1.5 }} onClick={handleLogin}>Login</Button>
          
          <Typography 
            variant="body2" 
            sx={{ mt: 2, cursor: 'pointer', color: '#2196f3', fontWeight: 'bold' }} 
            onClick={() => navigate('/register')}
          >
            Don't have an account? Sign Up
          </Typography>
        </Card>
      </Box>
    </Container>
  );
};

export default Login;


