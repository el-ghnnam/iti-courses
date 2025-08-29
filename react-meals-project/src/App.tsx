// Fixed App.tsx (added import for FiltersPage if needed, but assuming it's Filters.tsx renamed or wrapped)
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import MainDrawer from "./components/MainDrawer";
import Categories from "./pages/Categories";
import Meals from "./pages/Meals";
import MealDetailsPage from "./pages/MealsDetailsPage";
import Filters from "./components/Filters";
import Favorites from "./pages/Favorites";

const App: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Meals Around the World
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 250 }}>
          <MainDrawer onSelectScreen={() => setDrawerOpen(false)} />
        </Box>
      </Drawer>
      <Routes>
        <Route path="/" element={<Categories />} />
        <Route path="/meals/:categoryId" element={<Meals />} />
        <Route path="/meal/:mealId" element={<MealDetailsPage />} />
        <Route path="/filters" element={<Filters />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;
