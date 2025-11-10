import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link as RouterLink } from 'react-router-dom';
import {
  TextField, Button, Typography, Box, Alert, InputAdornment,
  IconButton, Link, Divider
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import AuthLayout from '../../layouts/AuthLayout';
import OTPModal from '../../components/auth/OTPModal';

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, loginWithVerification } = useAuth();
  const { showSuccess, showError } = useToast();
  
  const [formData, setFormData] = useState({
    email_or_phone: '',
    password: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // OTP Modal state
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  // Check for email verification status
  useEffect(() => {
    const status = searchParams.get('status');
    if (status === 'verified') {
      showSuccess('Email verified successfully! You can now log in.');
      // Clear URL parameters after showing toast
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 100);
    } else if (status === 'failed') {
      const reason = searchParams.get('reason');
      showError(`Email verification failed: ${reason || 'Unknown error'}`);
      // Clear URL parameters after showing toast
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 100);
    }
  }, [searchParams, showSuccess, showError, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      // Login: Validate credentials and send OTP
      const response = await login(formData.email_or_phone, formData.password);
      
      if (response.success) {
        showSuccess(response.message || 'OTP sent to your email');
        // Open OTP modal
        setOtpModalOpen(true);
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please check your credentials.';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerify = async (otpCode) => {
    try {
      // Verify OTP and complete login
      await loginWithVerification(formData.email_or_phone, otpCode);
      
      showSuccess('Login successful!');
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (err) {
      throw err; // Re-throw to be handled by OTPModal
    }
  };

  const handleResendOTP = async () => {
    try {
      const { apiService } = await import('../../services/api');
      const response = await apiService.resendOTP(formData.email_or_phone);
      if (response.success) {
        showSuccess(response.message || 'OTP resent successfully');
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      throw err; // Re-throw to be handled by OTPModal
    }
  };

  return (
    <AuthLayout>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            color: '#2C3E50',
            mb: 1,
          }}
        >
          Welcome to Healthnable
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: '#7F8C8D',
            mb: 3,
          }}
        >
          New to Healthnable?{' '}
          <Link
            component={RouterLink}
            to="/register"
            sx={{
              color: '#03C9D7',
              textDecoration: 'none',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Create an account
          </Link>
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#2C3E50',
            mb: 3,
            textAlign: 'left',
          }}
        >
          Sign in
        </Typography>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          name="email_or_phone"
          value={formData.email_or_phone}
          onChange={handleChange}
          required
          autoComplete="email"
          autoFocus
          sx={{ mb: 3 }}
          placeholder="Enter your email"
        />

        <TextField
          fullWidth
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          value={formData.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
          sx={{ mb: 2 }}
          placeholder="Enter your password"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  aria-label="toggle password visibility"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
          <Link
            component={RouterLink}
            to="/forgot-password"
            sx={{
              color: '#03C9D7',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Forgot Password?
          </Link>
        </Box>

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
          }}
        >
          {loading ? 'Signing in...' : 'Click Me'}
        </Button>
      </Box>

      {/* OTP Modal */}
      <OTPModal
        open={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        onVerify={handleOTPVerify}
        onResend={handleResendOTP}
        email={formData.email_or_phone}
      />
    </AuthLayout>
  );
};

export default LoginPage;