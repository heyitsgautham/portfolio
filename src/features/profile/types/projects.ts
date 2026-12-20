export type ProjectCategory =
  | "AI & Agents"
  | "Full-Stack & Cloud"
  | "Systems & Data";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  /** Stable unique identifier (used as list key/anchor). */
  id: string;
  title: string;
  /** Primary category for gallery filtering. */
  category: ProjectCategory;
  /**
   * Project period for display and sorting.
   * Use "MM.YYYY" format. Omit `end` for ongoing or single-month projects.
   */
  period: {
    /** Start date (e.g., "05.2025"). */
    start: string;
    /** End date; use "Present" for ongoing or omit for single-month builds. */
    end?: string;
  };
  /** Public URL (repository, store listing, or docs). */
  link: string;
  /** Optional live demo or hosted product URL. */
  liveLink?: string;
  /** Tags/technologies for chips or filtering. */
  skills: string[];
  /** Short 1-line summary for card display. */
  summary: string;
  /** Optional rich description; Markdown and line breaks supported. */
  description?: string;

  /** Whether the project card is expanded by default in the UI. */
  isExpanded?: boolean;

  /** URL-safe slug for the project detail page (e.g., "skill-sync"). */
  slug: string;
  /** Optional cover image path (relative to /public, e.g. "/images/projects/foo.webp"). */
  image?: string;
  /** 2-3 sentence high-level intro paragraph. */
  intro: string;
  /** Optional verified outcomes / engineering metrics displayed on the detail page. */
  metrics?: ProjectMetric[];
  /** Bullet-point list of unique/standout features. */
  uniqueFeatures: string[];
  /** Structured tech stack breakdown by category. */
  techStackDetail: { label: string; items: string }[];
  /** Optional accent color (hex format, e.g., "#FF5733"). */
  accentColor?: string;
  /** Optional dark mode accent color (hex format). Defaults to accentColor if not provided. */
  accentColorDark?: string;
};
