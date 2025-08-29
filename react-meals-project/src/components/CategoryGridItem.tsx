import styled from "@emotion/styled";
import { Card, CardContent, Typography, type SxProps } from "@mui/material";
import type { Category } from "../types/category.ts";

const StyledCard = styled(Card)<{ color: string }>`
  background: linear-gradient(
    45deg,
    ${({ color }) => `${color}80`},
    ${({ color }) => `${color}E6`}
  );
  border-radius: 16px;
  cursor: pointer;
  transition: transform 0.2s;
  &:hover {
    transform: scale(1.02);
  }
`;

interface CategoryGridItemProps {
  category: Category;
  onSelectCategory: () => void;
  sx?: SxProps;
}

const CategoryGridItem: React.FC<CategoryGridItemProps> = ({
  category,
  onSelectCategory,
  sx,
}) => {
  return (
    <StyledCard color={category.color} onClick={onSelectCategory} sx={sx}>
      <CardContent>
        <Typography variant="h5" color="text.primary" align="center">
          {category.title}
        </Typography>
      </CardContent>
    </StyledCard>
  );
};

export default CategoryGridItem;
