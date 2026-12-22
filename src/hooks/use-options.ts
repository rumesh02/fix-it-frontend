"use client";

import { WORK_FIELDS, type WorkField } from "@/constants/work-fields";
import { useApi } from "@/hooks/use-api";
import { getOptions, type PlatformOptions } from "@/services/platform";

/** Asked once a minute at most, however many forms use it. */
const KEEP_MS = 60_000;
let latest: { at: number; options: Promise<PlatformOptions> } | null = null;

function loadOptions() {
  if (!latest || Date.now() - latest.at > KEEP_MS) {
    const options = getOptions();
    latest = { at: Date.now(), options };
    options.catch(() => {
      latest = null; // ask again next time
    });
  }
  return latest.options;
}

/** What an admin has set for the forms; null until it is known (or if it can't be loaded). */
export function usePlatformOptions(): PlatformOptions | null {
  const { result } = useApi(loadOptions);
  return result.state === "ready" ? result.data : null;
}

/**
 * The kinds of work that can be chosen now, plus `keep`: the ones a job or profile already has, which it may
 * keep. All of them until the list is known; the API refuses one that is turned off.
 */
export function useWorkFields(keep: string[] = []): WorkField[] {
  const options = usePlatformOptions();
  return WORK_FIELDS.filter(
    ({ slug }) =>
      !options || options.categories.includes(slug) || keep.includes(slug),
  );
}
