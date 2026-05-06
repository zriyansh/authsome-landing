import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Authsome · Local auth for AI agents",
  description:
    "A local credential broker that keeps OAuth2 and API keys fresh for every AI agent. No SaaS, no leaks, no browser at runtime.",
  metadataBase: new URL("https://authsome.dev"),
  openGraph: {
    title: "Authsome · Local auth for AI agents",
    description:
      "Log in once. Your agents stay authenticated. A local credential broker for AI agents.",
    url: "https://authsome.dev",
    siteName: "Authsome",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Authsome · Local auth for AI agents",
    description:
      "Log in once. Your agents stay authenticated. A local credential broker for AI agents.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
