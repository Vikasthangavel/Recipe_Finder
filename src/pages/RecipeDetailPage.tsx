import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Recipe } from '../types';
import { recipeService } from '../services/recipeService';
import RecipeDetails from '../components/RecipeDetails';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const RecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Fetch recipe details
  const fetchRecipe = useCallback(async () => {
    if (!id) {
      setError('Recipe ID not provided');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const recipeId = parseInt(id, 10);
      if (isNaN(recipeId)) {
        throw new Error('Invalid recipe ID');
      }

      const fetchedRecipe = await recipeService.getRecipeById(recipeId);
      setRecipe(fetchedRecipe);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipe');
      setRecipe(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Load recipe on mount
  useEffect(() => {
    fetchRecipe();
  }, [fetchRecipe]);

  // Handle back navigation
  const handleBack = () => {
    navigate('/');
  };

  // Handle retry
  const handleRetry = () => {
    fetchRecipe();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={handleBack}
            className="flex items-center text-blue-500 hover:text-blue-700 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Recipes
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <Loading message="Loading recipe details..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : recipe ? (
          <RecipeDetails recipe={recipe} onBack={handleBack} />
        ) : (
          <ErrorMessage message="Recipe not found" />
        )}
      </main>
    </div>
  );
};

export default RecipeDetailPage;
