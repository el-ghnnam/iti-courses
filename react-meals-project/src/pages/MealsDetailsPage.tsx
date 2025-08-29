import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Box, CircularProgress, Typography, Button } from "@mui/material";
import MealDetails from "../components/MealDetails";
import type { Meal } from "../types/meals.ts";
import { useNavigate } from "react-router-dom";

const MealDetailsPage: React.FC = () => {
  const { mealId } = useParams<{ mealId: string }>();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mealId) {
      setError("No meal selected.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    axios
      .get(`http://localhost:3001/meals/${mealId}`)
      .then((response) => {
        const mealData = response.data;
        // Basic validation to ensure meal data is complete
        if (
          !mealData ||
          !mealData.id ||
          !mealData.title ||
          !mealData.imageUrl
        ) {
          throw new Error("Invalid meal data received.");
        }
        setMeal(mealData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching meal:", error);
        setError("Failed to load meal details. Please try again.");
        setLoading(false);
      });
  }, [mealId]);

  if (loading) {
    return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  }

  if (error) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h5" color="error">
          {error}
        </Typography>
        <Typography variant="body1" mt={2}>
          Check your API or try a different meal.
        </Typography>
        <Button
          variant="contained"
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
        <Button
          variant="outlined"
          onClick={() => navigate(`/meals/${meal?.categories?.[0] || ""}`)}
          sx={{ mb: 2 }}
        >
          Back to Meals
        </Button>
      </Box>
    );
  }

  if (!meal) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h5" color="error">
          No meal data available.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <MealDetails meal={meal} />
    </Box>
  );
};

export default MealDetailsPage;
