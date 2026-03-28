function CategoriesTabs({ categories, selectedCategory, onSelect }) {
  const allTabs = ['All', ...categories];

  return (
    <>
      <div className="mt-8 sm:hidden">
        <label htmlFor="category-select" className="mb-2 block text-sm font-medium text-gray-900">
          Select category
        </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(event) => onSelect(event.target.value)}
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
        >
          {allTabs.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <ul className="mt-8 hidden flex-wrap gap-4 border-b border-gray-200 text-center text-gray-500 sm:flex">
        {allTabs.map((category) => (
          <li className="me-2" key={category}>
            <button
              type="button"
              onClick={() => onSelect(category)}
              className={`inline-block rounded-full border px-4 py-2 transition-all duration-300 ${
                selectedCategory === category
                  ? 'border-black bg-black text-white'
                  : 'border-gray-400 shadow hover:bg-gray-50 hover:text-gray-600 hover:shadow-xl'
              }`}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default CategoriesTabs;