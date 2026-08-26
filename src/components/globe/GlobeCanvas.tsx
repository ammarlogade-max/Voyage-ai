"use client";

import dynamic from "next/dynamic";
import type { Port } from "@/lib/types";

const Globe = dynamic(() => import("./Globe").then((mod) => mod.Globe), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-glass-border border-t-cyan-glow" />
    </div>
  ),
});

export function GlobeCanvas({
  origin,
  destination,
  progress,
}: {
  origin: Port;
  destination: Port;
  progress: number;
}) {
  return <Globe origin={origin} destination={destination} progress={progress} />;
}
