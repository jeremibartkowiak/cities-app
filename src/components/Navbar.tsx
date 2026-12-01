import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-5xl items-center gap-6 px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900 hover:text-blue-700">
          Home
        </Link>
        <Link href="/cities" className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700">
          Cities list
        </Link>
      </nav>
    </header>
  );
}
