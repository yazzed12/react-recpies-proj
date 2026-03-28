import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMealById } from '../api/mealsApi';

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 576 512" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M549.66 124.08c-6.28-23.65-24.79-42.28-48.28-48.6C458.78 64 288 64 288 64S117.22 64 74.63 75.49c-23.5 6.32-42 24.95-48.29 48.6C14.93 166.95 14.93 256.39 14.93 256.39s0 89.44 11.41 132.3c6.29 23.65 24.79 41.5 48.29 47.82C117.22 448 288 448 288 448s170.78 0 213.38-11.49c23.49-6.32 42-24.17 48.28-47.82 11.41-42.86 11.41-132.3 11.41-132.3s0-89.44-11.41-132.31zM232.15 337.59V175.19l142.74 81.2-142.74 81.2z" />
    </svg>
  );
}

function SourceIcon() {
  return (
    <svg viewBox="0 0 17 17" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M8.52 0a8.5 8.5 0 100 17 8.5 8.5 0 000-17zm-7.47 9h2.93c.05 1.02.21 2.03.51 3H1.89a7.45 7.45 0 01-.84-3zm2.93-1H1.05c.07-1.08.36-2.09.84-3h2.6a13.3 13.3 0 00-.51 3zm1.57-3h5.9c.33.97.52 1.97.56 3H4.98c.04-1.03.23-2.03.57-3zm5.9 7h-5.9a12.2 12.2 0 01-.56-3h7.01a12.2 12.2 0 01-.55 3zm-1.04 1c-.44 1.19-1.06 2.19-1.89 2.88-.83-.69-1.45-1.69-1.89-2.88h3.78zm2.11-1a13.3 13.3 0 00.51-3h2.93a7.45 7.45 0 01-.84 3h-2.6zm.51-4a13.3 13.3 0 00-.51-3h2.6c.48.91.77 1.92.84 3h-2.93zM8.52 1.14c.82.69 1.44 1.69 1.88 2.86H6.64c.44-1.17 1.06-2.17 1.88-2.86z" />
    </svg>
  );
}

function MealDetailsPage() {
  const { id } = useParams();

  const [meal, setMeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function loadMealDetails() {
      try {
        setError('');
        setIsLoading(true);

        const mealData = await getMealById(id);

        if (isCancelled) {
          return;
        }

        if (!mealData) {
          setError('Meal not found. Please check the meal id in the URL.');
          setMeal(null);
          return;
        }

        setMeal(mealData);
      } catch (requestError) {
        if (!isCancelled) {
          setError('Failed to load meal details. Please try again.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadMealDetails();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  const ingredients = useMemo(() => {
    if (!meal) {
      return [];
    }

    const result = [];

    for (let index = 1; index <= 20; index += 1) {
      const ingredient = meal[`strIngredient${index}`]?.trim();
      const measure = meal[`strMeasure${index}`]?.trim();

      if (ingredient && measure) {
        result.push({ ingredient, measure });
      }
    }

    return result;
  }, [meal]);

  if (isLoading) {
    return (
      <div className="container p-4">
        <div className="h-80 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container p-4">
        <div className="max-w-[480px] rounded-2xl bg-white p-6">
          <p className="text-red-700">{error}</p>
          <Link to="/" className="mt-4 inline-block rounded-lg bg-[#21BA75] px-4 py-2 text-white">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container p-4">
      <div className="flex gap-4 flex-col lg:flex-row ">
        <div className="lg:w-2/3">
          <h1 className="text-5xl mb-4 md:mb-4 pacifico-700">{meal.strMeal}</h1>

          <div className="grid gap-4 items-stretch lg:grid-cols-2">
            <div>
              <img className="w-full rounded-2xl mb-8" src={meal.strMealThumb} alt={meal.strMeal} />

              <ul className="flex gap-4 justify-center">
                {meal.strYoutube && (
                  <li className="bg-red-600 text-white py-2 px-4 rounded-lg ">
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={meal.strYoutube}
                      className="flex gap-2 justify-center items-center"
                    >
                      <YoutubeIcon />
                      youtube
                    </a>
                  </li>
                )}

                {meal.strSource && (
                  <li className="bg-[#21BA75] text-white py-2 px-4 rounded-lg ">
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={meal.strSource}
                      className="flex gap-2 justify-center items-center"
                    >
                      <SourceIcon />
                      source
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <p className="font-normal">{meal.strInstructions}</p>
          </div>
        </div>

        <div className="lg:w-1/3 p-4">
          <div className="bg-white rounded-2xl p-4">
            <h3 className="text-2xl font-semibold mb-4 border-b-4 p-2">Ingredients</h3>

            {ingredients.map((item) => (
              <div
                key={`${item.ingredient}-${item.measure}`}
                className="flex justify-between p-2 border-b-2 last-of-type:border-b-0"
              >
                <span>{item.ingredient}:</span>
                <span>{item.measure}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MealDetailsPage;
