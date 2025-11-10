import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, CircularProgress, Alert } from '@mui/material';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    const statusParam = searchParams.get('status');
    const reason = searchParams.get('reason');

    if (statusParam === 'verified') {
      setStatus('success');
      setMessage('Your email has been verified successfully! Redirecting to login...');
      setTimeout(() => navigate('/login?verified=true'), 3000);
    } else if (statusParam === 'failed') {
      setStatus('error');
      if (reason === 'invalid_token') {
        setMessage('Invalid verification link. The link may be incorrect.');
      } else if (reason === 'expired') {
        setMessage('Verification link has expired. Please register again.');
      } else if (reason === 'user_not_found') {
        setMessage('User account not found.');
      } else if (reason === 'error') {
        setMessage('An error occurred during verification. Please try again.');
      } else {
        setMessage('Email verification failed.');
      }
      setTimeout(() => navigate('/login'), 5000);
    } else if (token) {
      // Backend will handle the verification and redirect back here with status
      setMessage('Verifying your email...');
    } else {
      setStatus('error');
      setMessage('No verification token provided.');
      setTimeout(() => navigate('/login'), 3000);
    }
  }, [searchParams, navigate]);

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {status === 'verifying' && (
          <>
            <CircularProgress size={60} sx={{ mb: 3 }} />
            <Typography variant="h5" component="h1" gutterBottom>
              Verifying Email
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {message}
            </Typography>
          </>
        )}

        {status === 'success' && (
          <Alert severity="success" sx={{ width: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Email Verified!
            </Typography>
            <Typography variant="body2">
              {message}
            </Typography>
          </Alert>
        )}

        {status === 'error' && (
          <Alert severity="error" sx={{ width: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Verification Failed
            </Typography>
            <Typography variant="body2">
              {message}
            </Typography>
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default VerifyEmailPage;