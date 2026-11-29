import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-luxury-black px-6 text-center text-white">
      <div className="pointer-events-none fixed inset-0 bg-thara-radial opacity-60" />
      <div className="relative z-10 max-w-md space-y-6">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-gold">
          THARA TEX
        </p>
        <h1 className="font-display text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
          404
        </h1>
        <p className="text-sm leading-relaxed text-cream/75">
          The page you are looking for could not be found. Return to the THARA TEX wholesale
          showcase.
        </p>
        <Link href="/" className="btn-luxury-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
