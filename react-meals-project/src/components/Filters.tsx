import { useContext } from "react";
import {
  Box,
  Typography,
  Switch,
  List,
  ListItem,
  Card,
  CardContent,
} from "@mui/material";
import styled from "@emotion/styled";
import { FiltersContext } from "../providers/FiltersProvider";

const StyledCard = styled(Card)`
  background: linear-gradient(145deg, #ea5455, #112d4e);
  border-radius: 12px;
  margin-bottom: 16px;
  transition: box-shadow 0.2s;
  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }
`;

const Filters: React.FC = () => {
  const { filters, setFilter } = useContext(FiltersContext);

  return (
    <Box sx={{ maxWidth: "lg", mx: "auto", p: 3 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          mb: 4,
          fontWeight: "bold",
          fontSize: { xs: "1.75rem", md: "2.125rem" },
        }}
      >
        Your Filters
      </Typography>
      <List>
        {[
          {
            key: "glutenFree",
            label: "Gluten-Free",
            subtitle: "Only include gluten-free meals.",
          },
          {
            key: "lactoseFree",
            label: "Lactose-Free",
            subtitle: "Only include lactose-free meals.",
          },
          {
            key: "vegetarian",
            label: "Vegetarian",
            subtitle: "Only include vegetarian meals.",
          },
          {
            key: "vegan",
            label: "Vegan",
            subtitle: "Only include vegan meals.",
          },
        ].map(({ key, label, subtitle }) => (
          <ListItem key={key} sx={{ px: 2, py: 1 }}>
            <StyledCard sx={{ width: "100%" }}>
              <CardContent
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: { xs: "1.1rem", md: "1.25rem" } }}
                  >
                    {label}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: { xs: "0.875rem", md: "1rem" } }}
                  >
                    {subtitle}
                  </Typography>
                </Box>
                <Switch
                  checked={filters[key as keyof typeof filters]}
                  onChange={(e) =>
                    setFilter(key as keyof typeof filters, e.target.checked)
                  }
                  color="primary"
                  size="medium"
                />
              </CardContent>
            </StyledCard>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Filters;
