import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Recipe } from '../types';
import { recipeService } from '../services/recipeService';
import SearchBar from '../components/SearchBar';
import RecipeList from '../components/RecipeList';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const recipesPerPage = 6;

  // Fetch recipes
  const fetchRecipes = async (search?: string, page: number = 1) => {
    try {
      setLoading(true);
      setError('');
      
      const { recipes: fetchedRecipes, total } = await recipeService.getRecipes(
        search, 
        page, 
        recipesPerPage
      );
      
      setRecipes(fetchedRecipes);
      setTotalPages(Math.ceil(total / recipesPerPage));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchRecipes();
  }, []);

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    fetchRecipes(query, 1);
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchRecipes(searchQuery || undefined, page);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle recipe click
  const handleRecipeClick = (id: number) => {
    navigate(`/recipe/${id}`);
  };

  // Handle retry
  const handleRetry = () => {
    fetchRecipes(searchQuery || undefined, currentPage);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Recipe Finder
            </h1>
            <p className="text-gray-600 text-lg">
              Discover delicious recipes for every occasion
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <SearchBar
          placeholder="Search for recipes by name or category..."
          onSearch={handleSearch}
        />

        {/* Search Results Info */}
        {searchQuery && !loading && (
          <div className="mb-6">
            <p className="text-gray-600">
              {recipes.length > 0 
                ? `Found ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `No recipes found for "${searchQuery}"`
              }
            </p>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <Loading message="Fetching delicious recipes..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : (
          <>
            <RecipeList
              recipes={recipes}
              onRecipeClick={handleRecipeClick}
            />
            
            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Recipe Finder. Made with ❤️ for food lovers.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
