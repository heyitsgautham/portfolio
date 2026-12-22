import React from "react";

import { getIcon } from "@/components/icons";
import {
  CollapsibleChevronsIcon,
  CollapsibleContent,
  CollapsibleTrigger,
  CollapsibleWithContext,
} from "@/components/ui/collapsible";
import { Tag } from "@/components/ui/tag";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { Prose } from "@/components/ui/typography";

import { TECH_STACK } from "../../data/tech-stack";
import type { ExperiencePosition } from "../../types/experiences";
import { ExperienceIcon } from "./experience-position-icon";

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatMonthYear(dateStr: string): string {
  const [month, year] = dateStr.split(".");
  const monthIdx = parseInt(month, 10) - 1;
  if (Number.isNaN(monthIdx) || !SHORT_MONTHS[monthIdx] || !year) {
    return dateStr;
  }
  return `${SHORT_MONTHS[monthIdx]} ${year}`;
}

function formatEmploymentPeriod(
  period: ExperiencePosition["employmentPeriod"]
): string {
  const start = formatMonthYear(period.start);
  const end = period.end ? formatMonthYear(period.end) : "Present";
  return `${start} - ${end}`;
}

export function ExperiencePositionItem({
  position,
}: {
  position: ExperiencePosition;
}) {
  const periodLabel = formatEmploymentPeriod(position.employmentPeriod);

  return (
    <CollapsibleWithContext defaultOpen={position.isExpanded} asChild>
      <div className="relative rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-border hover:bg-card hover:shadow-md">
        <CollapsibleTrigger className="block w-full text-left transition-colors select-none">
          <div className="flex items-start gap-3.5 p-4 sm:items-center">
            <div
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-2 ring-primary/20"
              aria-hidden
            >
              <ExperienceIcon className="size-5" icon={position.icon} />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0 space-y-0.5">
                <h4 className="leading-tight font-semibold text-balance">
                  {position.title}
                </h4>

                {position.employmentType && (
                  <p className="text-sm text-muted-foreground">
                    {position.employmentType}
                  </p>
                )}
              </div>

              <time className="inline-flex w-fit shrink-0 items-center rounded-full border border-border/60 bg-muted/50 px-2.5 py-0.5 font-mono text-xs whitespace-nowrap text-muted-foreground">
                {periodLabel}
              </time>
            </div>

            <div
              className="shrink-0 pt-1 text-muted-foreground sm:pt-0 [&_svg]:size-4"
              aria-hidden
            >
              <CollapsibleChevronsIcon />
            </div>
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent className="overflow-hidden duration-300 data-[state=closed]:animate-collapsible-fade-up data-[state=open]:animate-collapsible-fade-down">
          <div className="space-y-4 border-t border-border/50 bg-muted/20 p-4">
            {position.description && (
              <Prose>
                {(() => {
                  const lines = position.description
                    .split("\n")
                    .filter((line) => line.trim().length > 0);

                  const blocks: Array<
                    | { type: "heading"; text: string }
                    | { type: "paragraph"; text: string }
                    | { type: "bullets"; items: string[][] }
                  > = [];

                  let currentBullets: string[][] = [];

                  for (const line of lines) {
                    const trimmed = line.trim();
                    const headingMatch = trimmed.match(/^\*\*(.+?)\*\*$/);

                    if (headingMatch) {
                      if (currentBullets.length > 0) {
                        blocks.push({ type: "bullets", items: currentBullets });
                        currentBullets = [];
                      }
                      blocks.push({ type: "heading", text: headingMatch[1] });
                    } else if (trimmed.startsWith("- ")) {
                      currentBullets.push([trimmed.substring(2).trim()]);
                    } else if (currentBullets.length > 0) {
                      currentBullets[currentBullets.length - 1].push(trimmed);
                    } else {
                      blocks.push({ type: "paragraph", text: trimmed });
                    }
                  }

                  if (currentBullets.length > 0) {
                    blocks.push({ type: "bullets", items: currentBullets });
                  }

                  return blocks.map((block, i) => {
                    if (block.type === "heading") {
                      return (
                        <p
                          key={i}
                          className="!mt-4 !mb-1.5 text-sm font-semibold text-foreground first:!mt-0"
                        >
                          {block.text}
                        </p>
                      );
                    }

                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={i}
                          className="!mt-2 !mb-2 text-sm leading-relaxed text-muted-foreground first:!mt-0"
                        >
                          {block.text}
                        </p>
                      );
                    }

                    return (
                      <ul key={i} className="!mt-1">
                        {block.items.map((bulletLines, j) => (
                          <li key={j}>
                            {bulletLines.map((line, k) => (
                              <React.Fragment key={k}>
                                {k > 0 && <br />}
                                {line}
                              </React.Fragment>
                            ))}
                          </li>
                        ))}
                      </ul>
                    );
                  });
                })()}
              </Prose>
            )}

            {Array.isArray(position.skills) && position.skills.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {position.skills.map((skill, index) => {
                  const techItem = TECH_STACK.find(
                    (item) =>
                      item.title === skill ||
                      item.displayName === skill ||
                      item.key === skill.toLowerCase()
                  );
                  const iconKey = techItem?.key || skill.toLowerCase();
                  const displayName =
                    techItem?.displayName || techItem?.title || skill;
                  const icon = getIcon(iconKey);

                  return (
                    <li key={index} className="flex">
                      <Tag className="flex items-center gap-1">
                        {icon && techItem?.href ? (
                          <SimpleTooltip
                            content={`Visit ${displayName} website`}
                          >
                            <a
                              href={techItem.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block"
                            >
                              {icon}
                            </a>
                          </SimpleTooltip>
                        ) : (
                          icon
                        )}
                        {displayName}
                      </Tag>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </CollapsibleWithContext>
  );
}
