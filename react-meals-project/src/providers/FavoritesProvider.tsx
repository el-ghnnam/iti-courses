import { createContext, useState, type ReactNode } from "react";
import type { Meal } from "../types/meals.ts";

interface FavoritesContextType {
  favorites: Meal[];
  toggleFavorite: (meal: Meal) => void;
}

export const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  toggleFavorite: () => {},
});

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Meal[]>([]);

  const toggleFavorite = (meal: Meal) => {
    setFavorites((prev) =>
      prev.some((m) => m.id === meal.id)
        ? prev.filter((m) => m.id !== meal.id)
        : [...prev, meal]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
