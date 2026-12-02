import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Ventures",
  description:
    "Explore full-stack systems, startups, and AI engineering projects built by Aksh Thakkar — including Wizuality, HiveScript, Pay365, Slotify, Shift, and Rapid ERP.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Ventures | Aksh Thakkar",
    description:
      "Products, startups, and full-stack systems built by Aksh Thakkar — Wizuality, HiveScript, Pay365, Slotify, Shift, and Rapid ERP.",
    url: "https://akshthakkar.tech/projects",
  },
  twitter: {
    title: "Projects & Ventures | Aksh Thakkar",
    description:
      "Products, startups, and full-stack systems built by Aksh Thakkar.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900 via-zinc-400/10 to-zinc-900">
      {children}
    </div>
  );
}
