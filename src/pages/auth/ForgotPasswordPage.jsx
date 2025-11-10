import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TextField, Button, Typography, Box, Alert, InputAdornment
} from '@mui/material';
import { Email } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import AuthLayout from '../../layouts/AuthLayout';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const { showSuccess, showError } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await resetPassword(email);
      setSuccess(true);
      showSuccess(response.message || 'Password reset link sent to your email');
    } catch (err) {
      const errorMessage = err.message || 'Failed to send reset email. Please try again.';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthLayout>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#2C3E50' }}>
            ✅ Reset Link Sent!
          </Typography>
          <Alert severity="success" sx={{ mb: 3, textAlign: 'left' }}>
            We've sent a password reset link to <strong>{email}</strong>
          </Alert>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Please check your email and follow the instructions to reset your password.
          </Typography>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate('/login')}
            sx={{
              backgroundColor: '#03C9D7',
              color: '#fff',
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '8px',
              '&:hover': {
                backgroundColor: '#028C96',
              },
            }}
          >
            Back to Login
          </Button>
        </Box>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#2C3E50' }}>
          🔐 Forgot Password?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Enter your email address and we'll send you a link to reset your password.
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
          sx={{ mb: 3 }}
          placeholder="Enter your email"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Email />
              </InputAdornment>
            ),
          }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={loading}
          sx={{
            backgroundColor: '#03C9D7',
            color: '#fff',
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(3, 201, 215, 0.25)',
            '&:hover': {
              backgroundColor: '#028C96',
              boxShadow: '0 6px 16px rgba(3, 201, 215, 0.35)',
            },
            '&:disabled': {
              backgroundColor: '#B0E1E5',
            },
            mb: 2,
          }}
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </Button>

        <Button
          fullWidth
          onClick={() => navigate('/login')}
          sx={{
            color: '#03C9D7',
            textTransform: 'none',
            fontWeight: 500,
          }}
        >
          Back to Login
        </Button>
      </Box>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;