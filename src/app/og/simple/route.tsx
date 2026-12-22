import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { parseSearchParams, simpleOgParamsSchema } from "@/lib/og-params";

export async function GET(request: Request) {
  const parsed = parseSearchParams(request, simpleOgParamsSchema);
  if ("error" in parsed) return parsed.error;
  const { title } = parsed.data;
  const subtitle =
    new URL(request.url).searchParams.get("subtitle") ||
    "Founding Full-Stack & AI Engineer · Lokam.ai";

  const robotoCondensedMedium = await readFile(
    join(process.cwd(), "src/assets/fonts/RobotoCondensed-Medium.ttf")
  );

  return new ImageResponse(
    (
      <div tw="w-full h-full flex flex-col justify-between text-white bg-zinc-950 p-20">
        <div tw="absolute flex inset-y-0 w-px border border-zinc-800 left-16" />
        <div tw="absolute flex inset-y-0 w-px border border-zinc-800 right-16" />
        <div tw="absolute flex inset-x-0 h-px border border-zinc-800 top-16" />
        <div tw="absolute flex inset-x-0 h-px border border-zinc-800 bottom-16" />

        <div tw="flex items-center justify-between text-zinc-400 text-2xl">
          <span>gauthamkrishna.dev</span>
          <span>@heyitsgautham</span>
        </div>

        <div tw="flex flex-col">
          <h1
            tw="font-medium m-0 leading-tight"
            style={{
              fontFamily: "RobotoCondensed",
              fontSize: 82,
            }}
          >
            {title}
          </h1>
          <p
            tw="text-zinc-400 mt-4 m-0"
            style={{
              fontFamily: "RobotoCondensed",
              fontSize: 34,
            }}
          >
            {subtitle}
          </p>
        </div>

        <div tw="flex items-center text-zinc-500 text-2xl">
          <span>Voice AI · LLMs · FastAPI · TypeScript · PostgreSQL · AWS</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "RobotoCondensed",
          data: robotoCondensedMedium,
          weight: 500,
        },
      ],
    }
  );
}
