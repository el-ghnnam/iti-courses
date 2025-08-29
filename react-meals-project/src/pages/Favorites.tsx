import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import styled from "@emotion/styled";
import { FavoritesContext } from "../providers/FavoritesProvider";
import type { Meal } from "../types/meals.ts";

const ImageContainer = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
`;

const MealImage = styled("img")`
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`;

const Favorites: React.FC = () => {
  const { favorites } = useContext(FavoritesContext);
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 2, maxWidth: "md", mx: "auto" }}>
      <Typography variant="h4" align="center" sx={{ mb: 2 }}>
        Your Favorites
      </Typography>
      {favorites.length === 0 ? (
        <Box textAlign="center" mt={4}>
          <Typography variant="h5">No favorite meals yet!</Typography>
          <Typography variant="body1" mt={2}>
            Add some meals to your favorites.
          </Typography>
        </Box>
      ) : (
        <ImageContainer>
          {favorites.map((meal: Meal) => (
            <MealImage
              key={meal.id}
              src={meal.imageUrl}
              alt={meal.title}
              onClick={() => navigate(`/meal/${meal.id}`)}
            />
          ))}
        </ImageContainer>
      )}
    </Box>
  );
};

export default Favorites;
