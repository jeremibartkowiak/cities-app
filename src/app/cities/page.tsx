import citiesData from '../../data/cities.json';
import { City } from '../../types/city';
import CityCard from '../../components/CityCard';

export default function Page() {
    const cities = citiesData as City[];
    return (
        <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">Cities</h1>
                <p className="mt-2 text-slate-600">Here are the cities in the app.</p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {cities.map((city) => (
                        <CityCard key={city.id} city={city} />
                    ))}
                </div>
            </section>
        </main>
  );
}