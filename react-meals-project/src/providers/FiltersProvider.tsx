import { createContext, useState, type ReactNode } from "react";

interface Filters {
  glutenFree: boolean;
  lactoseFree: boolean;
  vegetarian: boolean;
  vegan: boolean;
}

interface FiltersContextType {
  filters: Filters;
  setFilter: (filter: keyof Filters, value: boolean) => void;
}

export const FiltersContext = createContext<FiltersContextType>({
  filters: {
    glutenFree: false,
    lactoseFree: false,
    vegetarian: false,
    vegan: false,
  },
  setFilter: () => {},
});

interface FiltersProviderProps {
  children: ReactNode;
}

export const FiltersProvider: React.FC<FiltersProviderProps> = ({
  children,
}) => {
  const [filters, setFilters] = useState<Filters>({
    glutenFree: false,
    lactoseFree: false,
    vegetarian: false,
    vegan: false,
  });

  const setFilter = (filter: keyof Filters, value: boolean) => {
    setFilters((prev) => ({ ...prev, [filter]: value }));
  };

  return (
    <FiltersContext.Provider value={{ filters, setFilter }}>
      {children}
    </FiltersContext.Provider>
  );
};
