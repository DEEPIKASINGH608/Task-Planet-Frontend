import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Card } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await axios.post('https://task-planet-backend-mu.vercel.app/api/auth/signup', { username, email, password });
      
      // AUTO-LOGIN: Save data and go straight home
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      
      window.location.href = "/"; 
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="900" sx={{ color: '#e0c341', mb: 3 }}>SocialPlanet</Typography>
        <Card sx={{ p: 4, borderRadius: 4, boxShadow: 5 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>Create Account</Typography>
          <TextField fullWidth label="Username" sx={{ mb: 2 }} value={username} onChange={(e) => setUsername(e.target.value)} />
          <TextField fullWidth label="Email" sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField fullWidth label="Password" type="password" sx={{ mb: 3 }} value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button fullWidth variant="contained" sx={{ bgcolor: '#e0c341', py: 1.5, fontWeight: 'bold' }} onClick={handleRegister}>Sign Up & Enter</Button>
          <Typography variant="body2" sx={{ mt: 2, cursor: 'pointer', color: '#2196f3' }} onClick={() => navigate('/login')}>Already have an account? Login</Typography>
        </Card>
      </Box>
    </Container>
  );
};

export default Register;




