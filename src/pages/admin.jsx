import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Box,
} from '@mui/material';
import './loginpage.css'; 

export default function AdminLoginForm() {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const response = await fetch('http://localhost:8080/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      const result = await response.text();
      if (response.ok) {
        localStorage.setItem('adminId', result.trim());
        alert('Admin login successful');
        navigate('/admin/dashboard');
      } else {
        alert('Login failed: ' + result);
      }
    } catch (err) {
      alert('Login error: ' + err.message);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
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
          >
            Admin Login
          </Typography>

          <TextField
            label="Admin Username"
            variant="outlined"
            fullWidth
            margin="normal"
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
          />
          <TextField
            label="Password"
            variant="outlined"
            type="password"
            fullWidth
            margin="normal"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />
          <Button
            onClick={login}
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}
          >
            Login
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
