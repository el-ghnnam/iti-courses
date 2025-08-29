import styled from "@emotion/styled";
import { Card, CardMedia, Typography, Box } from "@mui/material";
import type { Meal } from "../types/meals.ts";
import ScheduleIcon from "@mui/icons-material/Schedule";
import WorkIcon from "@mui/icons-material/Work";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

const StyledCard = styled(Card)`
  margin: 8px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  position: relative; /* Added to serve as positioning context for Overlay */
  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`;

const Overlay = styled(Box)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.54);
  padding: 6px 16px;
  color: white;
`;

const Trait = styled(Box)`
  display: flex;
  align-items: center;
  margin: 0 8px;
`;

interface MealItemProps {
  meal: Meal;
  onSelectMeal: () => void;
}

const MealItem: React.FC<MealItemProps> = ({ meal, onSelectMeal }) => {
  const complexityText =
    meal.complexity.charAt(0).toUpperCase() + meal.complexity.slice(1);
  const affordabilityText =
    meal.affordability.charAt(0).toUpperCase() + meal.affordability.slice(1);

  return (
    <StyledCard onClick={onSelectMeal}>
      <CardMedia
        component="img"
        height="200"
        image={meal.imageUrl}
        alt={meal.title}
      />
      <Overlay>
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: "bold", mb: 1.5 }}
        >
          {meal.title}
        </Typography>
        <Box display="flex" justifyContent="center" flexWrap="wrap" gap={1}>
          <Trait>
            <ScheduleIcon fontSize="small" />
            <Typography variant="body2" ml={0.5}>
              {`${meal.duration} min`}
            </Typography>
          </Trait>
          <Trait>
            <WorkIcon fontSize="small" />
            <Typography variant="body2" ml={0.5}>
              {complexityText}
            </Typography>
          </Trait>
          <Trait>
            <AttachMoneyIcon fontSize="small" />
            <Typography variant="body2" ml={0.5}>
              {affordabilityText}
            </Typography>
          </Trait>
          <Trait>
            <AttachMoneyIcon fontSize="small" />
            <Typography variant="body2" ml={0.5}>
              ${(+meal.price).toFixed(2)}
            </Typography>
          </Trait>
        </Box>
      </Overlay>
    </StyledCard>
  );
};

export default MealItem;
