const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json();
}

export async function getAllMeals() {
  const data = await request('/search.php?s=');
  return data.meals ?? [];
}

export async function getCategories() {
  const data = await request('/categories.php');
  return data.categories ?? [];
}

export async function getMealsByCategory(categoryName) {
  const data = await request(`/filter.php?c=${encodeURIComponent(categoryName)}`);
  return data.meals ?? [];
}

export async function getMealById(id) {
  const data = await request(`/lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ?? null;
}
