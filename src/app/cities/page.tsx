import citiesData from '../../data/cities.json';
import { City } from '../../types/city';
import CitiesList from '@/src/components/CitiesList';

const cities = citiesData as City[];

export default function CitiesPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Cities</h1>
      <p className="mt-1 text-slate-600">Here are the cities in the app.</p>
      <CitiesList cities={cities} />
    </section>
  );
}