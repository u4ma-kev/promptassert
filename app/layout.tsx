import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://promptassert.com"),
  title: "PromptAssert — AI Prompt Regression Testing",
  description:
    "Write test assertions for your LLM outputs. PromptAssert catches prompt regressions before they reach production. Works with OpenAI, Anthropic, Google, and any LLM.",
  openGraph: {
    title: "PromptAssert — AI Prompt Regression Testing",
    description:
      "assert(prompt_output == expected) — Write test assertions for your LLM outputs.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PromptAssert — AI Prompt Regression Testing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptAssert — AI Prompt Regression Testing",
    description:
      "Write test assertions for your LLM outputs. Catch prompt regressions before they reach production.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="min-h-screen flex flex-col" style={{ background: "#0a0a0a", color: "#ededed" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
