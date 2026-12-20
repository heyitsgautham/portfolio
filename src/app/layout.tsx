import "@/styles/globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { Person, WebSite, WithContext } from "schema-dts";

import { Providers } from "@/components/providers";
import { META_THEME_COLORS, SITE_INFO } from "@/config/site";
import { EDUCATION } from "@/features/profile/data/education";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { USER } from "@/features/profile/data/user";
import { fontMono, fontSans, fontVT323 } from "@/lib/fonts";

function getWebSiteJsonLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_INFO.name,
    url: SITE_INFO.url,
    alternateName: [USER.username],
  };
}

function getPersonJsonLd(): WithContext<Person> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gautham Krishna",
    alternateName: ["Gautham Krishna S", USER.username, "GK"],
    givenName: USER.firstName,
    familyName: USER.lastName,
    jobTitle: USER.jobTitle,
    description: USER.bio,
    url: SITE_INFO.url,
    email: "heyitsgautham@gmail.com",
    image: `${SITE_INFO.url}${USER.avatar}`,
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    alumniOf: EDUCATION.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
      url: edu.referenceLink,
    })),
    knowsAbout: [
      "Artificial Intelligence",
      "Voice AI",
      "Machine Learning",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Deep Learning",
      "PyTorch",
      "FastAPI",
      "PostgreSQL",
      "TypeScript",
      "Next.js",
      "Temporal",
      "Rust",
      "DuckDB",
      "OpenAI",
      "Claude",
      "Vapi",
      "Twilio",
      "Resend",
      "Playwright",
      "Terraform",
      "AWS",
      "Model Context Protocol",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    worksFor: USER.jobs.map((job) => ({
      "@type": "Organization",
      name: job.company,
      url: job.website,
    })),
  };
}

// Thanks @shadcn-ui, @tailwindcss
const darkModeScript = String.raw`
  try {
    if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
    }
  } catch (_) {}

  try {
    if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) {
      document.documentElement.classList.add('os-macos')
    }
  } catch (_) {}
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  alternates: {
    canonical: "/",
  },
  title: {
    template: `%s | ${SITE_INFO.name}`,
    default: "Gautham Krishna",
  },
  description: SITE_INFO.description,
  keywords: SITE_INFO.keywords,
  authors: [
    {
      name: "Gautham Krishna",
      url: SITE_INFO.url,
    },
  ],
  creator: "Gautham Krishna",
  openGraph: {
    siteName: SITE_INFO.name,
    url: "/",
    type: "profile",
    firstName: USER.firstName,
    lastName: USER.lastName,
    username: USER.username,
    gender: USER.gender,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE_INFO.ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: META_THEME_COLORS.light,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} ${fontVT323.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: darkModeScript }}
        />
        {/*
          Thanks @tailwindcss. We inject the script via the `<Script/>` tag again,
          since we found the regular `<script>` tag to not execute when rendering a not-found page.
         */}
        <Script src={`data:text/javascript;base64,${btoa(darkModeScript)}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebSiteJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getPersonJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground antialiased selection:bg-selection selection:text-selection-foreground">
        <noscript>
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background p-6 text-center">
            <div className="max-w-md space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">
                JavaScript Required
              </h1>
              <p className="text-muted-foreground">
                This portfolio works best with JavaScript enabled. Please enable
                it to view the full experience.
              </p>
            </div>
          </div>
        </noscript>
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
