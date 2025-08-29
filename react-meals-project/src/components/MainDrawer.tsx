import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
} from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import SettingsIcon from "@mui/icons-material/Settings";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";

interface MainDrawerProps {
  onSelectScreen: () => void;
}

const MainDrawer: React.FC<MainDrawerProps> = ({ onSelectScreen }) => {
  const navigate = useNavigate();

  const handleSelect = (screen: string) => {
    onSelectScreen();
    if (screen === "meals") navigate("/");
    else if (screen === "filters") navigate("/filters");
    else if (screen === "favorites") navigate("/favorites");
  };

  return (
    <Box>
      <Box
        sx={{
          p: 2,
          bgcolor: "primary.main",
          color: "white",
          display: "flex",
          alignItems: "center",
        }}
      >
        <FastfoodIcon sx={{ fontSize: 48, mr: 2 }} />
        <Typography variant="h6">Cooking Up!</Typography>
      </Box>
      <Divider />
      <List>
        <ListItemButton onClick={() => handleSelect("meals")}>
          <ListItemIcon>
            <RestaurantIcon />
          </ListItemIcon>
          <ListItemText
            primary="Meals"
            primaryTypographyProps={{ fontSize: 24 }}
          />
        </ListItemButton>

        <ListItemButton onClick={() => handleSelect("filters")}>
          <ListItemIcon>
            <SettingsIcon />
          </ListItemIcon>
          <ListItemText
            primary="Filters"
            primaryTypographyProps={{ fontSize: 24 }}
          />
        </ListItemButton>

        <ListItemButton onClick={() => handleSelect("favorites")}>
          <ListItemIcon>
            <FavoriteIcon />
          </ListItemIcon>
          <ListItemText
            primary="Favorites"
            primaryTypographyProps={{ fontSize: 24 }}
          />
        </ListItemButton>
      </List>
    </Box>
  );
};

export default MainDrawer;
