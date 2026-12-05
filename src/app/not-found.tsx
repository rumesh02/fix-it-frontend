import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-24 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="max-w-md text-stone-600">
        We couldn&apos;t find the page you were looking for.
      </p>
      <ButtonLink href={ROUTES.home} className="mt-4">
        Go to the home page
      </ButtonLink>
    </section>
  );
}
