'use client';

import { useState } from 'react';
import { City } from '../types/city';
import CityCard from './CityCard';

export default function CitiesList({ cities }: { cities: City[] }) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCities = cities.filter((city) =>
        city.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    return (
        <div className="mt-6">
            <div className="max-w-md">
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

            {filteredCities.length === 0 ? (
                <p className="mt-6 text-slate-600">
                    No cities found matching “{searchQuery}”.
                </p>
            ) : (
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredCities.map((city) => (
                        <li key={city.id}>
                            <CityCard city={city} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
