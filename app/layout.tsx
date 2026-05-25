import type { Metadata } from "next";
import { Analytics } from "./analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skillkraftz.com"),
  title: {
    default: "SkillKraftz LLC",
    template: "%s | SkillKraftz LLC",
  },
  description:
    "SkillKraftz LLC is a long-term umbrella for software systems, tooling, automation, digital media, and experimental technical work.",
  openGraph: {
    title: "SkillKraftz LLC",
    description:
      "A technical umbrella for software, systems, media, and experiments.",
    url: "https://www.skillkraftz.com",
    siteName: "SkillKraftz LLC",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "SkillKraftz LLC",
    description:
      "A technical umbrella for software, systems, media, and experiments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
