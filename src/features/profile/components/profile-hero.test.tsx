import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { USER } from "@/features/profile/data/user";

import { ProfileHero } from "./profile-hero";

describe("ProfileHero", () => {
  it("names the user in the page heading", () => {
    render(<ProfileHero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      USER.displayName
    );
  });

  it("shows the avatar with the user's name as alt text", () => {
    render(<ProfileHero />);

    expect(screen.getByAltText(USER.displayName)).toBeInTheDocument();
  });

  it("starts the flip sentences on the first one", () => {
    render(<ProfileHero />);

    expect(screen.getByText(USER.flipSentences[0])).toBeInTheDocument();
  });

  it("offers the decoded email address in the Get in touch link", () => {
    render(<ProfileHero />);

    expect(screen.getByRole("link", { name: /get in touch/i })).toHaveAttribute(
      "href",
      `mailto:${atob(USER.email)}`
    );
  });

  it("links the Resume / CV action to /resume", () => {
    render(<ProfileHero />);

    const resume = screen.getByRole("link", { name: /resume \/ cv/i });
    expect(resume).toHaveAttribute("href", "/resume");
  });

  it("renders one labelled link per social profile", () => {
    render(<ProfileHero />);

    for (const link of SOCIAL_LINKS) {
      expect(screen.getByRole("link", { name: link.title })).toHaveAttribute(
        "href",
        link.href
      );
    }
  });
});
