import { useEffect, useState } from 'react';
import CategoriesTabs from '../components/CategoriesTabs';
import MealCard from '../components/MealCard';
import { getAllMeals, getCategories, getMealsByCategory } from '../api/mealsApi';

function MealsSkeleton() {
  return (
    <div className="mt-24 grid gap-x-6 gap-y-20 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-80 animate-pulse rounded-[35px] bg-white p-12" />
      ))}
    </div>
  );
}

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isMealsLoading, setIsMealsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function loadInitialData() {
      try {
        setError('');
        setIsPageLoading(true);

        const [categoriesData, mealsData] = await Promise.all([getCategories(), getAllMeals()]);

        if (isCancelled) {
          return;
        }

        setCategories(categoriesData.map((item) => item.strCategory));
        setMeals(mealsData);
      } catch (requestError) {
        if (!isCancelled) {
          setError('Something went wrong while loading meals. Please try again.');
        }
      } finally {
        if (!isCancelled) {
          setIsPageLoading(false);
        }
      }
    }

    loadInitialData();

    return () => {
      isCancelled = true;
    };
  }, []);

  async function handleCategorySelect(category) {
    if (category === selectedCategory) {
      return;
    }

    setSelectedCategory(category);
    setError('');
    setIsMealsLoading(true);

    try {
      const nextMeals = category === 'All' ? await getAllMeals() : await getMealsByCategory(category);
      setMeals(nextMeals);
    } catch (requestError) {
      setError('Failed to load meals for this category.');
    } finally {
      setIsMealsLoading(false);
    }
  }

  return (
    <section className="container px-4 py-8">
      <h1 className="hero-title bg-gradient-to-r from-[#F29724] via-[#ca1023c4] to-[#c90519] bg-clip-text text-4xl text-transparent">
        Learn, Cook, Eat Your Food
      </h1>

      <CategoriesTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={handleCategorySelect}
      />

      {error && <p className="mt-8 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}

      {isPageLoading || isMealsLoading ? (
        <MealsSkeleton />
      ) : meals.length === 0 ? (
        <p className="mt-24 rounded-lg bg-white p-4">No meals found.</p>
      ) : (
        <div className="meals mt-24 grid gap-x-6 gap-y-20 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </section>
  );
}

export default HomePage;
