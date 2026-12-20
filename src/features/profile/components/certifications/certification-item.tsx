"use client";

import dayjs from "dayjs";
import { ExpandIcon, ExternalLinkIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

import { getIcon, Icons } from "@/components/icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Certification } from "../../types/certifications";

export function CertificationItem({
  className,
  certification,
}: {
  className?: string;
  certification: Certification;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const hasExternalUrl =
    Boolean(certification.credentialURL) &&
    certification.credentialURL !== "#";

  // If certificate image is provided, show full certificate card + lightbox
  if (certification.certificateImageURL) {
    return (
      <>
        <article
          className={`group relative flex h-full flex-col overflow-hidden rounded-lg border border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg ${className ?? ""}`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Inspect ${certification.title} certificate`}
            className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={certification.certificateImageURL}
              alt={certification.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>

          <div className="flex flex-1 flex-col items-center justify-between gap-3 border-t border-border/50 bg-card p-4">
            <div className="space-y-1 text-center">
              <h3 className="line-clamp-2 font-semibold text-balance">
                {certification.title}
              </h3>
              <p className="font-mono text-xs text-muted-foreground">
                {certification.issuer} ·{" "}
                <time dateTime={dayjs(certification.issueDate).toISOString()}>
                  {dayjs(certification.issueDate).format("MMM YYYY")}
                </time>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary hover:underline"
              >
                <ExpandIcon className="size-3.5" aria-hidden />
                <span>View Certificate</span>
              </button>

              {hasExternalUrl && (
                <a
                  href={certification.credentialURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:underline"
                >
                  <span>Verify</span>
                  <ExternalLinkIcon className="size-3.5" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </article>

        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>{certification.title}</DialogTitle>
              <DialogDescription>
                {certification.issuer} · Issued{" "}
                {dayjs(certification.issueDate).format("MMM YYYY")}
                {certification.credentialID
                  ? ` · ID ${certification.credentialID}`
                  : ""}
              </DialogDescription>
            </DialogHeader>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted/20">
              <Image
                src={certification.certificateImageURL}
                alt={certification.title}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-contain"
              />
            </div>

            {hasExternalUrl && (
              <div className="flex justify-end">
                <a
                  href={certification.credentialURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-foreground hover:text-primary hover:underline"
                >
                  <span>Verify Credential</span>
                  <ExternalLinkIcon className="size-4" aria-hidden />
                </a>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // Fallback view with icon/logo
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-lg border border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg ${className ?? ""}`}
    >
      <div className="flex flex-1 flex-col items-center gap-4 p-6 text-center">
        <div className="flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-4 ring-2 ring-primary/20 transition-all group-hover:scale-105 group-hover:ring-primary/40">
          {certification.issuerLogoURL ? (
            <Image
              src={certification.issuerLogoURL}
              alt={certification.issuer}
              width={64}
              height={64}
              quality={100}
              className="size-full object-contain select-none"
              aria-hidden="true"
            />
          ) : (
            <div className="text-primary [&_svg]:size-10" aria-hidden="true">
              {getIcon(certification.issuerIconName) ?? <Icons.certificate />}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="line-clamp-2 leading-tight font-semibold text-balance">
            {certification.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            {certification.issuer}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-medium">
          <ShieldCheckIcon className="size-3.5" aria-hidden />
          <time dateTime={dayjs(certification.issueDate).toISOString()}>
            {dayjs(certification.issueDate).format("MMM YYYY")}
          </time>
        </div>
      </div>

      {hasExternalUrl && (
        <div className="flex items-center justify-center border-t border-border/50 bg-card p-3">
          <a
            href={certification.credentialURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary hover:underline"
          >
            <span>Verify Credential</span>
            <ExternalLinkIcon className="size-4" aria-hidden />
          </a>
        </div>
      )}
    </article>
  );
}
