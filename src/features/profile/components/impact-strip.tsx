import React from "react";

const IMPACT_METRICS = [
  {
    value: "55.1% -> 72.4%",
    label: "Voice pickup lift",
    detail: "Traced 3 root causes across live US dealerships and shipped assistant v2.2",
  },
  {
    value: "33.5% -> 84.8%",
    label: "Prompt-cache hits",
    detail: "Restructured 4 live OpenAI LLM prompt prefixes to be byte-stable",
  },
  {
    value: "9,831 calls",
    label: "SEV-1 replay tuned",
    detail: "Cut false SEV-1 pages from 28 to 13 with zero real alerts lost",
  },
  {
    value: "27 steps -> 1 CLI",
    label: "Onboarding automated",
    detail: "Automated Twilio, Vapi & AWS dealership setup with 92 tests",
  },
] as const;

export function ImpactStrip() {
  return (
    <section
      aria-label="Production engineering impact"
      className="pt-4 pb-2"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col justify-between gap-2 rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-colors hover:border-border hover:bg-card"
          >
            <div className="font-mono text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {metric.value}
            </div>
            <div className="space-y-1">
              <div className="font-mono text-xs font-semibold tracking-wider text-foreground/80 uppercase">
                {metric.label}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
