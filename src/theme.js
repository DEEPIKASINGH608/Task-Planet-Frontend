import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#2196f3' }, // Modern Blue
    secondary: { main: '#e0c341' }, // TaskPlanet Gold
    background: { default: '#f4f7f6' }
  },
  shape: { borderRadius: 12 }
});