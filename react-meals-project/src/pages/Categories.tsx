import { useState, useEffect } from "react";
import { Typography, Box, CircularProgress } from "@mui/material";
import axios from "axios";
import CategoryGridItem from "../components/CategoryGridItem";
import { useNavigate } from "react-router-dom";
import type { Category } from "../types/category.ts";

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:3001/categories")
      .then((response) => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        setError("Failed to load categories. Please try again later.");
        setLoading(false);
      });
  }, []);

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
          Check your API or try again.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: "100%", mx: "auto" }}>
      <Typography variant="h2" align="center" sx={{ mb: 4 }}>
        Categories
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        {categories.map((category) => (
          <CategoryGridItem
            key={category.id}
            category={category}
            onSelectCategory={() => navigate(`/meals/${category.id}`)}
            sx={{
              minWidth: "5vw",
              minHeight: "10vh",
              borderRadius: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              boxSizing: "border-box",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Categories;
