import { City } from '../types/city';
import Link from 'next/link';

export default function CityCard({ city }: { city: City }) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{city.name}</h2>
            <dl className="mt-4 space-y-1 text-sm text-slate-600">
            <div className="flex gap-1">
                <dt>Country:</dt>
                <dd className="font-medium text-slate-900">{city.country}</dd>
            </div>
            <div className="flex gap-1">
                <dt>Continent:</dt>
                <dd className="font-medium text-slate-900">{city.continent}</dd>
            </div>
            <div className="flex gap-1">
                <dt>Daily Cost:</dt>
                <dd className="font-medium text-slate-900">{city.dailyCost} PLN</dd>
            </div>
            </dl>
            <div className="mt-6">
            <Link
                href={`/cities/${city.slug}`}
                className="text-sm font-medium text-blue-600 hover:underline"
            >
                View details
            </Link>
            </div>
        </article>
    );
}