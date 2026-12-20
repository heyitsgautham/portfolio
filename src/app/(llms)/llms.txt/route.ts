import { SITE_INFO } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const content = `# gauthamkrishna.dev

> Portfolio of Gautham Krishna S — Founding Full-Stack & AI Engineer at Lokam.ai.

- [About](${SITE_INFO.url}/about.md): Background, tech stack, and contact links.
- [Experience](${SITE_INFO.url}/experience.md): Production engineering impact at Lokam.ai and Presidio.
- [Projects](${SITE_INFO.url}/projects.md): Selected full-stack, AI, and systems projects.
- [Awards](${SITE_INFO.url}/awards.md): Hackathon finals, Kaggle ranks, and academic honors.
- [Certifications](${SITE_INFO.url}/certifications.md): Certifications and credentials earned.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
