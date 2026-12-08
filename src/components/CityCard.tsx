import Link from 'next/link';
import { City } from '../types/city';

interface CityCardProps {
  city: City;
  isFavorite: boolean;
  onToggleFavorite: (id: City['id']) => void;
}

export default function CityCard({
  city,
  isFavorite,
  onToggleFavorite,
}: CityCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            {city.name}
          </h2>
          <button
            type="button"
            onClick={() => onToggleFavorite(city.id)}
            aria-label={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            className="shrink-0 rounded-full p-1.5 transition hover:bg-slate-100"
          >
            <img
              src={isFavorite ? '/icon-heart-red.png' : '/icon-heart-black.png'}
              alt=""
              className="h-6 w-6 object-contain"
            />
          </button>
        </div>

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
      </div>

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