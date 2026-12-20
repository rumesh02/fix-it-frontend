import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { m, L } = await getI18n();
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-24 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="text-3xl font-bold tracking-tight">{m.notFound.title}</h1>
      <p className="max-w-md text-stone-600">{m.notFound.text}</p>
      <ButtonLink href={ROUTES.home} className="mt-4">
        {L((m) => m.notFound.home)}
      </ButtonLink>
    </section>
  );
}
