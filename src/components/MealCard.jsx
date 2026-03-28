import { Link } from 'react-router-dom';

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm6.93 9h-2.95a15.77 15.77 0 00-1.18-5.03A8.02 8.02 0 0118.93 11zM12 4.07c.83 1.2 1.48 3.02 1.77 4.93h-3.54c.29-1.91.94-3.73 1.77-4.93zM4.07 13h2.95c.1 1.81.46 3.56 1.05 5.03A8.02 8.02 0 014.07 13zm2.95-2H4.07a8.02 8.02 0 014-5.03A14.81 14.81 0 007.02 11zm4.98 8.93c-.83-1.2-1.48-3.02-1.77-4.93h3.54c-.29 1.91-.94 3.73-1.77 4.93zM10 13c-.11-.99-.18-1.99-.18-3s.07-2.01.18-3h4c.11.99.18 1.99.18 3s-.07 2.01-.18 3h-4zm4.8 5.03c.59-1.47.95-3.22 1.05-5.03h2.95a8.02 8.02 0 01-4 5.03z" />
    </svg>
  );
}

function MealCard({ meal }) {
  const displayName = meal.strMeal.split(' ').slice(0, 2).join(' ');

  return (
    <div className="meal group rounded-[35px] bg-white p-12 pb-4 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={meal.strMealThumb}
        className="-translate-y-20 w-full rounded-full shadow-2xl drop-shadow-xl transition-all duration-700 group-hover:rotate-[360deg]"
        alt={meal.strMeal}
        loading="lazy"
      />

      <h3 className="-mt-12 text-xl font-semibold tracking-wider">{displayName}</h3>

      {meal.strArea && (
        <h5 className="flex items-center justify-center gap-2 text-emerald-600">
          <GlobeIcon />
          {meal.strArea}
        </h5>
      )}

      <Link
        to={`/mealdetails/${meal.idMeal}`}
        className="mt-4 inline-block rounded-full bg-[#21BA75] px-8 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:shadow-lg"
      >
        View Recipe
      </Link>
    </div>
  );
}

export default MealCard;
