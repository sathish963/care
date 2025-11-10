import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  TextField, Button, Typography, Box, Alert, InputAdornment,
  IconButton, Checkbox, FormControlLabel, Grid, Link, Divider,
  Select, MenuItem, FormControl
} from '@mui/material';
import {
  Visibility, VisibilityOff, Email, Lock,
  Person, Phone, CheckCircle
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { FieldValidator } from '../../utils/validationPatterns';
import AuthLayout from '../../layouts/AuthLayout';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showSuccess, showError } = useToast();
  
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    phone_number: '',
    country_code: '+91',
    password: '',
    confirm_password: '',
    terms_accepted: false
  });
  
  const [phoneValid, setPhoneValid] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    const newValue = name === 'terms_accepted' ? checked : value;
    
    // Validate phone number in real-time
    if (name === 'phone_number') {
      const digitsOnly = value.replace(/\D/g, '');
      setPhoneValid(digitsOnly.length === 10);
    }
    
    setFormData({
      ...formData,
      [name]: newValue
    });
    setError('');
    setValidationErrors({});
  };

  const validateForm = () => {
    const errors = {};

    // Email validation
    const emailValidation = FieldValidator.validateEmail(formData.email);
    if (!emailValidation.isValid) {
      errors.email = emailValidation.message;
    }

    // Username validation
    const usernameValidation = FieldValidator.validateUsername(formData.username);
    if (!usernameValidation.isValid) {
      errors.username = usernameValidation.message;
    }

    // Phone number validation
    if (formData.phone_number) {
      const digitsOnly = formData.phone_number.replace(/\D/g, '');
      if (digitsOnly.length !== 10) {
        errors.phone_number = 'Phone number must be exactly 10 digits';
      }
    }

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

    // Terms accepted
    if (!formData.terms_accepted) {
      errors.terms_accepted = 'You must accept terms and conditions';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(formData);
      
      showSuccess('Registration successful! Please check your email to verify your account.');
      
      // Show success message and redirect
      navigate('/login', {
        state: {
          message: 'Registration successful! Please check your email to verify your account.'
        }
      });
    } catch (err) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      showError(errorMessage);
      
      // Handle validation errors if present
      if (err.errors && typeof err.errors === 'object') {
        setValidationErrors(err.errors);
      }
    } finally {
      setLoading(false);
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
          Already have an account?{' '}
          <Link
            component={RouterLink}
            to="/login"
            sx={{
              color: '#03C9D7',
              textDecoration: 'none',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Sign in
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
          Create Account
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  error={!!validationErrors.username}
                  helperText={validationErrors.username}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  error={!!validationErrors.email}
                  helperText={validationErrors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <FormControl fullWidth>
                      <Select
                        name="country_code"
                        value={formData.country_code}
                        onChange={handleChange}
                        sx={{ height: '56px' }}
                      >
                        <MenuItem value="+91">🇮🇳 +91 (India)</MenuItem>
                        <MenuItem value="+1">🇺🇸 +1 (USA)</MenuItem>
                        <MenuItem value="+44">🇬🇧 +44 (UK)</MenuItem>
                        <MenuItem value="+61">🇦🇺 +61 (Australia)</MenuItem>
                        <MenuItem value="+971">🇦🇪 +971 (UAE)</MenuItem>
                        <MenuItem value="+65">🇸🇬 +65 (Singapore)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={8}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      error={!!validationErrors.phone_number}
                      helperText={validationErrors.phone_number || 'Optional: Enter 10-digit phone number'}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone />
                          </InputAdornment>
                        ),
                        endAdornment: phoneValid && (
                          <InputAdornment position="end">
                            <CheckCircle sx={{ color: '#4CAF50' }} />
                          </InputAdornment>
                        ),
                      }}
                      inputProps={{
                        maxLength: 10,
                        pattern: '[0-9]*',
                        inputMode: 'numeric'
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  error={!!validationErrors.password}
                  helperText={validationErrors.password || 'Min 8 chars, uppercase, lowercase, number, special char'}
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
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirm_password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required
                  error={!!validationErrors.confirm_password}
                  helperText={validationErrors.confirm_password}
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
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      name="terms_accepted"
                      checked={formData.terms_accepted}
                      onChange={handleChange}
                      color="primary"
                    />
                  }
                  label={
                    <Typography variant="body2">
                      I accept the Terms and Conditions
                    </Typography>
                  }
                />
                {validationErrors.terms_accepted && (
                  <Typography variant="caption" color="error" display="block">
                    {validationErrors.terms_accepted}
                  </Typography>
                )}
              </Grid>
            </Grid>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={loading}
          sx={{
            mt: 3,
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
          {loading ? 'Creating Account...' : 'Create Account'}
        </Button>
      </Box>
    </AuthLayout>
  );
};

export default RegisterPage;