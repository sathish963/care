import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#03C9D7',
      light: '#4DD4E0',
      dark: '#028C96',
      contrastText: '#fff',
    },
    secondary: {
      main: '#FF9271',
      light: '#FFB599',
      dark: '#E6704A',
      contrastText: '#fff',
    },
    error: {
      main: '#ff0000',
      light: '#FFCECE',
      dark: '#CC0000',
      contrastText: '#fff',
    },
    warning: {
      main: '#FF9271',
      light: '#FFB599',
      dark: '#E6704A',
      contrastText: '#fff',
    },
    info: {
      main: '#03C9D7',
      light: '#4DD4E0',
      dark: '#028C96',
      contrastText: '#fff',
    },
    success: {
      main: '#009812',
      light: '#D5FFDA',
      dark: '#006B0D',
      contrastText: '#fff',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
  },
  typography: {
    fontFamily: ['Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(','),
    h1: { fontSize: '2.5rem', fontWeight: 500 },
    h2: { fontSize: '2rem', fontWeight: 500 },
    h3: { fontSize: '1.75rem', fontWeight: 500 },
    h4: { fontSize: '1.5rem', fontWeight: 500 },
    h5: { fontSize: '1.25rem', fontWeight: 500 },
    h6: { fontSize: '1rem', fontWeight: 500 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.08)',
        },
      },
    },
  },
});

export default theme;