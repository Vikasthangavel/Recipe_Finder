import { Recipe } from '../types';

const BASE_URL = 'http://localhost:3001';

export const recipeService = {
  // Get all recipes with optional search and pagination
  async getRecipes(
    search?: string, 
    page: number = 1, 
    limit: number = 6
  ): Promise<{ recipes: Recipe[]; total: number }> {
    try {
      let url = `${BASE_URL}/recipes?_page=${page}&_limit=${limit}`;
      
      if (search) {
        url += `&q=${encodeURIComponent(search)}`;
      }

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const recipes = await response.json();
      
      // Get total count for pagination
      const totalResponse = await fetch(`${BASE_URL}/recipes${search ? `?q=${encodeURIComponent(search)}` : ''}`);
      const totalRecipes = await totalResponse.json();
      
      return {
        recipes,
        total: totalRecipes.length
      };
    } catch (error) {
      console.error('Error fetching recipes:', error);
      throw new Error('Failed to fetch recipes. Please try again later.');
    }
  },

  // Get a single recipe by ID
  async getRecipeById(id: number): Promise<Recipe> {
    try {
      const response = await fetch(`${BASE_URL}/recipes/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Recipe not found');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching recipe:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch recipe. Please try again later.');
    }
  },

  // Search recipes by title or category
  async searchRecipes(query: string): Promise<Recipe[]> {
    try {
      const response = await fetch(`${BASE_URL}/recipes?q=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error searching recipes:', error);
      throw new Error('Failed to search recipes. Please try again later.');
    }
  }
};
