import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import App from "./App";
import theme from "./assets/theme.ts";
import { FavoritesProvider } from "./providers/FavoritesProvider";
import { FiltersProvider } from "./providers/FiltersProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <FavoritesProvider>
          <FiltersProvider>
            <App />
          </FiltersProvider>
        </FavoritesProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
