export interface Recipe {
  id: number;
  title: string;
  image: string;
  category: string;
  cookTime: string;
  servings: number;
  ingredients: string[];
  instructions: string[];
}

export interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
}

export interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export interface RecipeListProps {
  recipes: Recipe[];
  onRecipeClick: (id: number) => void;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface ApiResponse {
  recipes: Recipe[];
  total: number;
  page: number;
  limit: number;
}
