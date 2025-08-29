import { useContext } from "react";
import {
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { FavoritesContext } from "../providers/FavoritesProvider";
import type { Meal } from "../types/meals.ts";

interface MealDetailsProps {
  meal: Meal;
}

const MealDetails: React.FC<MealDetailsProps> = ({ meal }) => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.some((m) => m.id === meal.id);

  if (!meal.title || !meal.imageUrl) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h5" color="error">
          Invalid meal data.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: "md", mx: "auto", p: 2 }}>
      <Box sx={{ position: "relative" }}>
        <img
          src={meal.imageUrl}
          alt={meal.title}
          style={{ width: "100%", height: 300, objectFit: "cover" }}
        />
        <IconButton
          sx={{ position: "absolute", top: 8, right: 8 }}
          onClick={() => toggleFavorite(meal)}
        >
          {isFavorite ? <StarIcon color="warning" /> : <StarBorderIcon />}
        </IconButton>
      </Box>
      <Typography variant="h4" align="center" sx={{ my: 2 }}>
        {meal.title}
      </Typography>
      <Typography
        variant="h6"
        color="primary"
        sx={{ mt: 2, fontWeight: "bold" }}
      >
        Ingredients
      </Typography>
      <List>
        {meal.ingredients.map((ingredient, index) => (
          <ListItem key={index}>
            <ListItemText primary={ingredient} />
          </ListItem>
        ))}
      </List>
      <Typography
        variant="h6"
        color="primary"
        sx={{ mt: 2, fontWeight: "bold" }}
      >
        Steps
      </Typography>
      <List>
        {meal.steps.map((step, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={step}
              primaryTypographyProps={{ textAlign: "center" }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default MealDetails;
