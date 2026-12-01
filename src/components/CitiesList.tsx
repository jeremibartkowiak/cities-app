'use client';

import { useState } from 'react';
import { City } from '../types/city';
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
    sortBy: SortOption
): City[] {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = cities.filter((city) => {
        const matchesSearch = city.name.toLowerCase().includes(normalizedQuery);
        const matchesContinent =
            selectedContinent === 'All' || city.continent === selectedContinent;

        return matchesSearch && matchesContinent;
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

    const visibleCities = getFilteredAndSortedCities(
        cities,
        searchQuery,
        selectedContinent,
        sortBy
    );

    return (
        <div className="mt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
            </div>

            {visibleCities.length === 0 ? (
                <p className="mt-6 text-slate-600">
                    No cities found matching your criteria.
                </p>
            ) : (
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleCities.map((city) => (
                        <li key={city.id}>
                            <CityCard city={city} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
