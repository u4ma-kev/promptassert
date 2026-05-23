import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PromptAssert",
    short_name: "PromptAssert",
    description: "AI Prompt Regression Testing",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#22c55e",
    icons: [
      { src: "/favicon.ico", sizes: "any" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
