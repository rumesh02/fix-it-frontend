"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { m, L } = useI18n();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">{m.errorPage.title}</h1>
      <p className="max-w-md text-stone-600">{m.errorPage.text}</p>
      <Button onClick={() => retry()} className="mt-4">
        {L((m) => m.common.tryAgain)}
      </Button>
    </section>
  );
}
