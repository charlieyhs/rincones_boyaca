import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import 'leaflet/dist/leaflet.css';
import { createTheme, ThemeProvider } from '@mui/material';
import { CORAL, ESMERALDA, ESMERALDA_OSCURO, SOL, TURQUESA } from "./constants.js";

const theme = createTheme({
    palette: {
        primary: { main: ESMERALDA_OSCURO, contrastText: "#fff" },
        success: { main: ESMERALDA_OSCURO, light: ESMERALDA, contrastText: "#fff" },
        secondary: { main: CORAL, contrastText: "#fff" },
        info: { main: TURQUESA },
        warning: { main: SOL },
    },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider theme={theme}>
          <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
