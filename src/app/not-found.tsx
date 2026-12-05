import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p>We couldn&apos;t find the page you were looking for.</p>
      <Link href="/" className="underline">
        Go home
      </Link>
    </main>
  );
}
