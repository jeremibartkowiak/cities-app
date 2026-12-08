'use client';

import { useState } from 'react';
import { City } from '@/src/types/city';
import CityCard from './CityCard';

type SortOption = 'default' | 'name-asc' | 'cost-asc' | 'cost-desc';

const CONTINENTS = [
  'All',
  'Europe',
  'Asia',
  'North America',
  'South America',
  'Africa',
  'Australia',
];

function getFilteredAndSortedCities(
  cities: City[],
  searchQuery: string,
  selectedContinent: string,
  sortBy: SortOption,
  favoriteIds: City['id'][],
  showOnlyFavorites: boolean
): City[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = cities.filter((city) => {
    const matchesSearch = city.name.toLowerCase().includes(normalizedQuery);
    const matchesContinent =
      selectedContinent === 'All' || city.continent === selectedContinent;
    const matchesFavorite =
      !showOnlyFavorites || favoriteIds.includes(city.id);

    return matchesSearch && matchesContinent && matchesFavorite;
  });

  if (sortBy === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'cost-asc') {
      return a.dailyCost - b.dailyCost;
    }
    return b.dailyCost - a.dailyCost;
  });
}

export default function CitiesList({ cities }: { cities: City[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [favoriteIds, setFavoriteIds] = useState<City['id'][]>([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const handleToggleFavorite = (id: City['id']) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleCities = getFilteredAndSortedCities(
    cities,
    searchQuery,
    selectedContinent,
    sortBy,
    favoriteIds,
    showOnlyFavorites
  );

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="city-search"
            className="block text-sm font-medium text-slate-700"
          >
            Search cities
          </label>
          <input
            id="city-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a city name..."
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="continent-filter"
            className="block text-sm font-medium text-slate-700"
          >
            Continent
          </label>
          <select
            id="continent-filter"
            value={selectedContinent}
            onChange={(e) => setSelectedContinent(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none"
          >
            {CONTINENTS.map((continent) => (
              <option key={continent} value={continent}>
                {continent}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sort-by"
            className="block text-sm font-medium text-slate-700"
          >
            Sort by
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="default">Default</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="cost-asc">Daily Cost: Low to High</option>
            <option value="cost-desc">Daily Cost: High to Low</option>
          </select>
        </div>

        <div className="flex flex-col justify-end">
            <button
                type="button"
                onClick={() => setShowOnlyFavorites((prev) => !prev)}
                aria-pressed={showOnlyFavorites}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
                <img
                src={
                    showOnlyFavorites ? '/icon-heart-red.png' : '/icon-heart-black.png'
                }
                alt=""
                className="h-5 w-5 object-contain"
                />
                <span>Favorites ({favoriteIds.length})</span>
            </button>
        </div>
      </div>

      {visibleCities.length === 0 ? (
        <p className="mt-6 text-slate-600">
          No cities found matching your criteria.
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCities.map((city) => (
            <li key={city.id}>
              <CityCard
                city={city}
                isFavorite={favoriteIds.includes(city.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}