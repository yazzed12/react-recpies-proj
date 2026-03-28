import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MealDetailsPage from './pages/MealDetailsPage';
import logo from './assets/logo.png';

function SidebarItem({ label, highlighted, onClick }) {
  return (
    <li
      className={`px-4 border hover:scale-105 hover:shadow-xl hover:shadow-orange-50 transition-all rounded-xl text-lg ${
        highlighted
          ? 'bg-[#F29724] mb-6 text-white border-transparent shadow-lg shadow-orange-300 font-semibold'
          : 'border-gray-300'
      }`}
    >
      <Link to="/" onClick={onClick} className="flex items-center p-2 rounded-lg">
        <span className="flex-1 ms-3 whitespace-nowrap">{label}</span>
      </Link>
    </li>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsSidebarOpen(true)}
        className="fixed left-3 top-3 z-[60] inline-flex items-center rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 sm:hidden"
      >
        <span className="sr-only">Open sidebar</span>
        <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 5.25a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10zm0 5.25a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75z"
          />
        </svg>
      </button>

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-64 transition-transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="h-full overflow-y-auto bg-gray-50 px-3 py-4">
          <div className="px-4 py-3">
            <img src={logo} className="w-full" alt="logo" />
          </div>

          <ul className="mt-6 space-y-4 font-medium">
            <SidebarItem label="Meals" highlighted onClick={closeSidebar} />
            <SidebarItem label="Ingredients" onClick={closeSidebar} />
            <SidebarItem label="Area" onClick={closeSidebar} />
          </ul>
        </div>
      </aside>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-[40] bg-black opacity-50 sm:hidden" onClick={closeSidebar} />
      )}

      <div className="min-h-screen overflow-hidden p-4 sm:ml-64">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mealdetails/:id" element={<MealDetailsPage />} />
          <Route path="/meal/:id" element={<MealDetailsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>

      <footer className="relative z-[55] rounded-lg bg-white shadow-sm">
        <div className="mx-auto w-full max-w-screen-xl p-4 md:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <img src={logo} className="h-8 w-auto" alt="logo" />
            <span className="text-2xl font-bold text-blue-700">Route</span>
          </div>
          <hr className="my-6 border-gray-200 lg:my-8" />
          <span className="block text-sm text-gray-500">(c) 2026 Student Assignment. All Rights Reserved.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
