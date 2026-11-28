"use client";

import { useSearchParams } from "next/navigation";
import ProfileFinder from "@/components/tools/ProfileFinder";
import type { FinderRow } from "@/lib/profileFinder";

const STATE_KEYS = ["shape", "dmin", "dmax", "kg", "ix", "sort", "cmp"] as const;

export default function ProfileFinderClient({ rows }: { rows: FinderRow[] }) {
  const searchParams = useSearchParams();
  const filtered = new URLSearchParams();
  for (const key of STATE_KEYS) {
    const value = searchParams.get(key);
    if (value) filtered.set(key, value.slice(0, 400));
  }
  return <ProfileFinder rows={rows} initialSearch={filtered.toString()} />;
}
