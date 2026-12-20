"use client";

import { FileTextIcon, MailIcon } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { USER } from "@/features/profile/data/user";
import { FlipSentences } from "@/registry/flip-sentences";

export function ProfileHero() {
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["7.5deg", "-7.5deg"]
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-7.5deg", "7.5deg"]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <section className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:gap-6">
      {/* Profile Picture - 3D Tilt */}
      <div className="shrink-0">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateY,
            rotateX,
            transformStyle: "preserve-3d",
            perspective: 800,
          }}
          className="relative flex justify-center p-1 sm:p-2"
        >
          <motion.div
            style={{
              transform: "translateZ(50px)",
              transformStyle: "preserve-3d",
            }}
            className="relative size-28 sm:size-36 md:size-44"
          >
            <div className="relative size-full overflow-hidden rounded-full border-4 border-border shadow-xl">
              <Image
                src={USER.avatar}
                alt={USER.displayName}
                fill
                sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
                className="object-cover object-[center_15%]"
                priority
              />

              {/* Subtle specular overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-info/10 via-transparent to-info/10"
                animate={{ opacity: isHovered ? 0.3 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Subtle ambient glow */}
            <motion.div
              className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-foreground/5 blur-xl"
              animate={{
                scale: isHovered ? 1.2 : 1,
                opacity: isHovered ? 0.2 : 0.05,
              }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center gap-3 p-1 sm:p-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            {USER.displayName}
          </h1>

          <div className="mt-2">
            <FlipSentences sentences={USER.flipSentences} />
          </div>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I build production voice-AI pipelines, reliable backend systems, and
          full-stack developer tools—from FastAPI, PostgreSQL, and Temporal to
          Twilio, Vapi, and Next.js.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-1">
          <Button asChild size="lg" className="rounded-full px-7">
            <a href="/resume">
              <FileTextIcon className="mr-2 size-4" />
              Resume / CV
            </a>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="rounded-full px-7"
          >
            <a href={`mailto:${atob(USER.email)}`}>
              <MailIcon className="mr-2 size-4" />
              Get in touch
            </a>
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          {SOCIAL_LINKS.map((link) => {
            const IconComponent =
              typeof link.icon === "function" ? link.icon : null;

            return (
              <SimpleTooltip key={link.title} content={link.title}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {IconComponent && <IconComponent className="size-5" />}
                  <span className="sr-only">{link.title}</span>
                </a>
              </SimpleTooltip>
            );
          })}
        </div>
      </div>
    </section>
  );
}
