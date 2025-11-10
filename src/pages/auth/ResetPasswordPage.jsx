import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  TextField, Button, Typography, Box, Alert, InputAdornment, IconButton
} from '@mui/material';
import { Visibility, VisibilityOff, Lock } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { FieldValidator } from '../../utils/validationPatterns';
import AuthLayout from '../../layouts/AuthLayout';
import OTPModal from '../../components/auth/OTPModal';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { confirmPasswordReset, verifyResetPasswordOTP } = useAuth();
  const { showSuccess, showError } = useToast();
  const email = searchParams.get('email');

  const [formData, setFormData] = useState({
    password: '',
    confirm_password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  // OTP Modal state
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setError('');
    setValidationErrors({});
  };

  const validateForm = () => {
    const errors = {};

    // Password validation
    const passwordValidation = FieldValidator.validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      errors.password = passwordValidation.message;
    }

    // Confirm password
    const confirmPasswordValidation = FieldValidator.validateConfirmPassword(
      formData.password,
      formData.confirm_password
    );
    if (!confirmPasswordValidation.isValid) {
      errors.confirm_password = confirmPasswordValidation.message;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError('Invalid or missing email parameter');
      showError('Invalid or missing email parameter');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await confirmPasswordReset(email, formData.password, formData.confirm_password);
      
      // After successful password reset, OTP is required
      if (response.success) {
        showSuccess(response.message || 'Password reset initiated. Please verify OTP.');
        setOtpModalOpen(true);
      }
    } catch (err) {
      const errorMessage = err.message || 'Password reset failed. Please try again.';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerify = async (otpCode) => {
    try {
      // Verify OTP and complete login
      await verifyResetPasswordOTP(email, otpCode);
      
      showSuccess('Password reset successful! Please login.');
      // Navigate to login page
      navigate('/login');
    } catch (err) {
      throw err; // Re-throw to be handled by OTPModal
    }
  };

  const handleResendOTP = async () => {
    try {
      const { apiService } = await import('../../services/api');
      const response = await apiService.resendOTP(email);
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
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#2C3E50' }}>
          🔐 Reset Your Password
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Enter your new password below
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
              label="New Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              required
              error={!!validationErrors.password}
              helperText={validationErrors.password || 'Min 8 chars, uppercase, lowercase, number, special char'}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              name="confirm_password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirm_password}
              onChange={handleChange}
              required
              error={!!validationErrors.confirm_password}
              helperText={validationErrors.confirm_password}
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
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
          }}
        >
          {loading ? 'Resetting Password...' : 'Reset Password'}
        </Button>
      </Box>

      {/* OTP Modal after password reset */}
      <OTPModal
        open={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        onVerify={handleOTPVerify}
        onResend={handleResendOTP}
        email={email}
      />
    </AuthLayout>
  );
};

export default ResetPasswordPage;