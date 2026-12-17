"use client";

import { useSyncExternalStore } from "react";

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning.";
  if (hour < 18) return "Good afternoon.";
  return "Good evening.";
}

const subscribe = () => () => {};
const getSnapshot = () => greetingFor(new Date().getHours());
const getServerSnapshot = () => null;

/** Greeting from the visitor's own clock. Server renders a blank line; the client fills it in. */
export default function Greeting({ className }: { className?: string }) {
  const text = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <p className={className} style={{ minHeight: "1.4em" }}>
      {text ?? " "}
    </p>
  );
}
