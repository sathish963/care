import React from 'react';
import { Box, Grid, useTheme, useMediaQuery } from '@mui/material';

const AuthLayout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        background: '#ffffff',
      }}
    >
      <Grid container sx={{ minHeight: '100vh' }}>
        {/* Left Side - Illustration with Gradient Background */}
        {!isMobile && (
          <Grid
            item
            md={7}
            sx={{
              background: 'radial-gradient(rgb(210, 241, 223), rgb(211, 215, 250), rgb(186, 216, 244))',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 4,
              position: 'relative',
            }}
          >
            {/* Logo at top */}
            <Box
              sx={{
                position: 'absolute',
                top: 20,
                left: 40,
              }}
            >
              <img 
                src="/assets/images/logos/Healthnable.png" 
                alt="Healthnable" 
                style={{ height: 35 }}
                onError={(e) => {
                  // Fallback: hide image if not found
                  e.target.style.display = 'none';
                }}
              />
            </Box>

            {/* Main illustration in center */}
            <Box
              sx={{
                maxWidth: '600px',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/assets/images/backgrounds/login-bg.svg"
                alt="Healthcare Management"
                style={{
                  width: '100%',
                  maxWidth: '600px',
                  height: 'auto',
                }}
              />
            </Box>
          </Grid>
        )}

        {/* Right Side - Form */}
        <Grid
          item
          xs={12}
          md={5}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            padding: { xs: 3, sm: 4, md: 6 },
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: '450px',
            }}
          >
            {children}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AuthLayout;