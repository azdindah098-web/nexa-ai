import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-center justify-center text-center">
      <p className="text-sm text-brand">404</p>
      <h1 className="mt-2 text-2xl font-semibold">This page does not exist</h1>
      <Link href="/en" className="mt-6 rounded-xl border border-line px-4 py-2 text-sm text-white/75 hover:text-white">
        Home
      </Link>
    </main>
  );
}
