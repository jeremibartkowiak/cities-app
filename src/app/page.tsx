import Link from 'next/link';

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Welcome to the Cities App
        </h1>
        <p className="mt-2 text-slate-600">Discover the cities in our collection.</p>
        <Link
          className="mt-6 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          href="/cities"
        >
          View Cities
        </Link>
      </section>
    </main>
  );
}