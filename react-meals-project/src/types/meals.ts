export type Complexity = "simple" | "challenging" | "hard";

export type Affordability = "affordable" | "pricey" | "luxurious";

export interface Meal {
  id: string;
  categories: string[];
  price: string;
  title: string;
  imageUrl: string;
  ingredients: string[];
  steps: string[];
  duration: number;
  complexity: Complexity;
  affordability: Affordability;
  isGlutenFree: boolean;
  isVegan: boolean;
  isVegetarian: boolean;
  isLactoseFree: boolean;
}
