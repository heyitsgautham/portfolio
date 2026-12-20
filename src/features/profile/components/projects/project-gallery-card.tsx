"use client";

import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useLayoutEffect, useRef, useState } from "react";

import { getIcon } from "@/components/icons";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

import { TECH_STACK } from "../../data/tech-stack";
import type { Project } from "../../types/projects";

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
  if (dateStr === "Present") return "Present";
  const [month, year] = dateStr.split(".");
  const monthIdx = parseInt(month, 10) - 1;
  if (Number.isNaN(monthIdx) || !SHORT_MONTHS[monthIdx] || !year) {
    return dateStr;
  }
  return `${SHORT_MONTHS[monthIdx]} ${year}`;
}

function formatPeriod(period: Project["period"]): string {
  const start = formatMonthYear(period.start);
  if (!period.end) return start;
  if (period.end === "Present") return `${start} – Present`;

  const [startMonth, startYear] = period.start.split(".");
  const [endMonth, endYear] = period.end.split(".");
  const end = formatMonthYear(period.end);

  if (startYear && endYear && startYear === endYear && startMonth !== endMonth) {
    const sm = SHORT_MONTHS[parseInt(startMonth, 10) - 1];
    return sm ? `${sm} – ${end}` : `${start} – ${end}`;
  }
  return `${start} – ${end}`;
}

export function ProjectGalleryCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const formattedPeriod = formatPeriod(project.period);
  const summaryText = project.summary;

  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(project.skills.length);
  const [measured, setMeasured] = useState(true);

  const computeVisible = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = Array.from(container.children) as HTMLElement[];
    if (children.length === 0) return;

    children.forEach((c) => {
      c.style.display = "";
      c.classList.remove("hidden");
    });

    const firstChild = children[0];
    if (!firstChild || firstChild.offsetHeight === 0) return;

    const firstTop = firstChild.offsetTop;
    const lineHeight = firstChild.offsetHeight;
    const gap = 6;
    const maxBottom = firstTop + lineHeight * 2 + gap;

    let count = 0;
    for (const child of children) {
      if (child.dataset.overflow) continue;
      if (child.offsetTop + child.offsetHeight <= maxBottom) {
        count++;
      } else {
        break;
      }
    }

    const remaining = project.skills.length - count;
    if (remaining > 0 && count > 0) {
      count = Math.max(1, count - 1);
    }

    setVisibleCount(count);
    setMeasured(true);
  }, [project.skills.length]);

  useLayoutEffect(() => {
    computeVisible();

    const handleResize = () => computeVisible();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [computeVisible]);

  const remaining = project.skills.length - visibleCount;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-card hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {/* Cover image */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted/30">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-muted/20 to-primary/10 transition-all group-hover:from-primary/10 group-hover:to-primary/15" />
        )}

        {project.liveLink && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
            Live
            <ArrowUpRightIcon className="size-3" aria-hidden />
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Title + Period */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate font-mono text-base font-semibold">
            {project.title.split(" - ")[0]}
          </h3>
          <time className="shrink-0 font-mono text-xs whitespace-nowrap text-muted-foreground">
            {formattedPeriod}
          </time>
        </div>

        {/* Summary */}
        {summaryText && (
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {summaryText}
          </p>
        )}

        {/* Tech tags — static chips (no nested interactive <a> inside Link) */}
        {project.skills.length > 0 && (
          <div
            ref={containerRef}
            className={cn(
              "mt-auto flex flex-wrap gap-1.5 pt-1",
              !measured && "invisible"
            )}
          >
            {project.skills.map((skill, index) => {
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
                <Tag
                  key={index}
                  className={cn(
                    "flex items-center gap-1 text-xs",
                    measured && index >= visibleCount && "hidden"
                  )}
                >
                  {icon}
                  {displayName}
                </Tag>
              );
            })}
            {remaining > 0 && (
              <Tag data-overflow="true" className="shrink-0 text-xs">
                +{remaining}
              </Tag>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
