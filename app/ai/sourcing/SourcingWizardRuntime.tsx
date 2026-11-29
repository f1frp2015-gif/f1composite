"use client";

import { useEffect, useRef } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { sourcingRecommendationSchema } from "@/lib/sourcingSchema";
import { getAcquisition } from "@/lib/acquisitionClient";

export type SourcingObject = Partial<{
  summary: string;
  profileFamily: Partial<{
    name: string;
    why: string;
    products: Array<Partial<{ name: string; path: string }> | undefined>;
  }>;
  resinSystem: Partial<{
    recommended: string;
    why: string;
    alternatives: Array<string | undefined>;
  }>;
  standards: Array<string | null | undefined>;
  caseStudyMatches: Array<Partial<{ title: string; slug: string; why: string }> | undefined>;
  rfqInputs: Array<string | undefined>;
  nextSteps: Array<Partial<{ label: string; href: string }> | undefined>;
}>;

export interface SourcingRuntimeState {
  object: SourcingObject | undefined;
  isLoading: boolean;
  error: Error | undefined;
  stop: () => void;
  ready: boolean;
}

export interface SourcingRuntimeProps {
  request: { id: number; prompt: string } | null;
  onStateChange: (state: SourcingRuntimeState) => void;
}

/**
 * Dynamically imported headless AI SDK runtime for /ai/sourcing.
 * Keeps @ai-sdk/react and zod (sourcingRecommendationSchema) out of the initial
 * page bundle until the user interacts with the wizard.
 */
export default function SourcingWizardRuntime({ request, onStateChange }: SourcingRuntimeProps) {
  const { object, submit, isLoading, stop, error } = useObject({
    api: "/api/sourcing",
    schema: sourcingRecommendationSchema,
  });

  const lastSubmittedIdRef = useRef<number>(0);

  useEffect(() => {
    if (request && request.id !== lastSubmittedIdRef.current) {
      lastSubmittedIdRef.current = request.id;
      submit({ prompt: request.prompt, acquisition: getAcquisition() });
      onStateChange({ object, isLoading: true, error, stop, ready: true });
      return;
    }
    onStateChange({ object, isLoading, error, stop, ready: true });
  }, [request, object, isLoading, error, stop, submit, onStateChange]);

  return null;
}
