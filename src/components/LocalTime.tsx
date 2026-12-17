"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Toronto",
});

/** Re-render on each minute boundary. */
function subscribe(onChange: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    clearTimeout(timeout);
    if (interval) clearInterval(interval);
  };
}
const getSnapshot = () => fmt.format(new Date());
const getServerSnapshot = () => null;

/** Toronto local time. Text swap only, no animation. */
export default function LocalTime() {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <time style={{ fontVariantNumeric: "tabular-nums" }}>
      {now ?? " "}
    </time>
  );
}
