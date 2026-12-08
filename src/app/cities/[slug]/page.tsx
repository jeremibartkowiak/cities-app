import Link from 'next/link';
import { notFound } from 'next/navigation';
import citiesData from '@/src/data/cities.json';
import { City } from '@/src/types/city';

const cities = citiesData as City[];

interface CityDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CityDetailsPage({ params }: CityDetailsPageProps) {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);

  if (!city) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <Link
        href="/cities"
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        ← Back to cities
      </Link>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-900">{city.name}</h1>

        <dl className="mt-4 space-y-2 text-sm text-slate-600">
          <div className="flex gap-2">
            <dt className="font-medium text-slate-700">Country:</dt>
            <dd>{city.country}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-slate-700">Continent:</dt>
            <dd>{city.continent}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-slate-700">Daily Cost:</dt>
            <dd>{city.dailyCost} PLN</dd>
          </div>
        </dl>

        <p className="mt-6 leading-relaxed text-slate-700">
          {city.description}
        </p>
      </article>
    </section>
  );
}