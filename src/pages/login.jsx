import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Box,
} from '@mui/material';
import './loginpage.css';
export default function LoginForm() {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });

      const result = await response.text();
      if (response.ok) {
        localStorage.setItem('userId', result.trim());
        alert('Login successful Welcome to XYZ Bank!');
        navigate('/dashboard');
      } else {
        alert('Login failed: ' + result);
      }
    } catch (error) {
      alert('Login error: ' + error.message);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={10} sx={{ p: 4, borderRadius: 3 }}>
          <Typography
            variant="h4"
            textAlign="center"
            color="primary"
            fontWeight="bold"
            gutterBottom
          >
            XYZ BANK
          </Typography>
          <Typography
            variant="h6"
            textAlign="center"
            sx={{ mb: 3, color: '#555' }}
            style={{fontWeight:"bold"}}
          >
            Login To Your Account
          </Typography>

          <TextField
            label="Username"
            fullWidth
            variant="outlined"
            margin="normal"
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            margin="normal"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, py: 1.5, fontWeight: 'bold', fontSize: '1rem' }}
            onClick={login}
          >
            Login
          </Button>

          <Typography textAlign="center" sx={{ mt: 3 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#1976d2', textDecoration: 'none' }}>
              Sign up here
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
