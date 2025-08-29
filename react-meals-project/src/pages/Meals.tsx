import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Typography, Box, CircularProgress, Button } from "@mui/material";
import styled from "@emotion/styled";
import axios from "axios";
import MealItem from "../components/MealItem";
import { FiltersContext } from "../providers/FiltersProvider";
import type { Meal } from "../types/meals";
import type { Category } from "../types/category";

const MealsContainer = styled(Box)`
  display: grid;
  grid-template-columns: 1fr; /* 1 column on mobile */
  gap: 24px; /* Matches MUI Grid spacing={3} (3 * 8px = 24px) */
  width: 100%;
  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr); /* 2 columns on tablet */
  }
  @media (min-width: 960px) {
    grid-template-columns: repeat(3, 1fr); /* 3 columns on desktop */
  }
`;

const Meals: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { state } = useLocation();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categoryTitle, setCategoryTitle] = useState<string>(
    state?.categoryTitle || ""
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { filters } = useContext(FiltersContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!categoryId) {
      setError("No category selected.");
      setLoading(false);
      return;
    }

    // Fetch category title if not provided via state
    if (!categoryTitle) {
      axios
        .get(`http://localhost:3001/categories/${categoryId}`)
        .then((response) => {
          const category: Category = response.data;
          setCategoryTitle(category.title);
        })
        .catch((error) => {
          console.error("Error fetching category:", error);
          setCategoryTitle("Unknown Category");
        });
    }

    // Fetch and filter meals
    axios
      .get("http://localhost:3001/meals")
      .then((response) => {
        const allMeals = response.data;
        const filteredMeals = allMeals.filter(
          (meal: Meal) =>
            meal.categories.includes(categoryId) &&
            (!filters.glutenFree || meal.isGlutenFree) &&
            (!filters.lactoseFree || meal.isLactoseFree) &&
            (!filters.vegetarian || meal.isVegetarian) &&
            (!filters.vegan || meal.isVegan)
        );
        setMeals(filteredMeals);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching meals:", error);
        setError("Failed to load meals. Please try again later.");
        setLoading(false);
      });
  }, [categoryId, filters, categoryTitle]);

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
          Check your API or try a different category.
        </Typography>
        <Button
          variant="contained"
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: "lg", mx: "auto" }}>
      <Typography variant="h4" align="center" sx={{ mb: 4 }}>
        {categoryTitle || "Meals"}
      </Typography>
      {meals.length === 0 ? (
        <Box textAlign="center" mt={4}>
          <Typography variant="h5">No meals found!</Typography>
          <Typography variant="body1" mt={2}>
            Try selecting a different category or adjusting your filters.
          </Typography>
        </Box>
      ) : (
        <MealsContainer>
          {meals.map((meal) => (
            <MealItem
              key={meal.id}
              meal={meal}
              onSelectMeal={() =>
                navigate(`/meal/${meal.id}`, { state: { categoryTitle } })
              }
            />
          ))}
        </MealsContainer>
      )}
    </Box>
  );
};

export default Meals;
