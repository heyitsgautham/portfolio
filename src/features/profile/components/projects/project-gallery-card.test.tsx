import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Project } from "@/features/profile/types/projects";

import { ProjectGalleryCard } from "./project-gallery-card";

const project = {
  id: "p",
  slug: "sticky-net",
  category: "AI & Agents",
  title: "Sticky-Net - AI honeypot",
  period: { start: "01.2026" },
  link: "https://github.com/heyitsgautham/sticky-net",
  skills: ["Python", "FastAPI", "Docker", "Redis", "NLP", "Regex", "Go"],
  summary: "Traps scammers.",
  intro: "",
  uniqueFeatures: [],
  techStackDetail: [],
} as Project;

describe("ProjectGalleryCard", () => {
  it("shows the short title, formatted period and summary", () => {
    render(<ProjectGalleryCard project={project} />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      /^Sticky-Net$/
    );
    expect(screen.getByText("Jan 2026")).toBeInTheDocument();
    expect(screen.getByText("Traps scammers.")).toBeInTheDocument();
  });

  it("links directly to the project detail page without nested links", () => {
    render(<ProjectGalleryCard project={project} />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/projects/sticky-net");
  });

  it("shows every tag when layout cannot be measured", () => {
    render(<ProjectGalleryCard project={project} />);

    for (const skill of ["Python", "Regex", "Go"]) {
      expect(screen.getByText(skill).closest(".hidden")).toBeNull();
    }
    expect(screen.queryByText(/^\+\d+$/)).toBeNull();
  });

  describe("with measured layout", () => {
    // Lay tags out three per 20px row, so only two rows fit.
    beforeEach(() => {
      vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
        20
      );
      vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(
        function (this: HTMLElement) {
          const siblings = Array.from(this.parentElement?.children ?? []);
          return Math.floor(siblings.indexOf(this) / 3) * 26;
        }
      );
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("hides the tags past two rows behind a +N badge", () => {
      render(<ProjectGalleryCard project={project} />);

      // Six tags fit in two rows; one slot goes to the badge.
      expect(screen.getByText("+2")).toBeInTheDocument();
      expect(screen.getByText("Regex").closest(".hidden")).not.toBeNull();
      expect(screen.getByText("NLP").closest(".hidden")).toBeNull();
    });
  });
});
