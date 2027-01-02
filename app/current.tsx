"use client";
import { useSyncExternalStore } from "react";

// The site is exported as static HTML, so a year rendered at build time goes
// stale until the next deploy. These render the build-time value first, then
// switch to the visitor's date after hydration.
const subscribe = () => () => {};
function useDateValue(compute: (now: Date) => number, builtAt: string) {
  return useSyncExternalStore(
    subscribe,
    () => compute(new Date()),
    () => compute(new Date(builtAt)),
  );
}

export function CurrentYear({ builtAt }: { builtAt: string }) {
  return useDateValue((now) => now.getUTCFullYear(), builtAt);
}

export function YearsOfExperience({
  since,
  builtAt,
}: {
  since: string;
  builtAt: string;
}) {
  const [year, month] = since.split("-").map(Number);
  const years = useDateValue(
    (now) =>
      Math.floor(
        ((now.getUTCFullYear() - year) * 12 + now.getUTCMonth() + 1 - month) /
          12,
      ),
    builtAt,
  );
  return `${years}+ years of experience`;
}
