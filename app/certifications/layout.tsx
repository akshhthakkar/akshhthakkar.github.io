import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Verified certifications and achievements by Aksh Thakkar — ServiceNow CAD & CSA, AWS Cloud Foundations, NPTEL IoT (IIT Kharagpur), JPMorganChase Forage, and hackathons.",
  alternates: {
    canonical: "/certifications",
  },
  openGraph: {
    title: "Certifications & Achievements | Aksh Thakkar",
    description:
      "ServiceNow CAD & CSA, AWS Cloud Foundations, NPTEL IIT Kharagpur, Forage simulations, and engineering awards.",
    url: "https://akshthakkar.tech/certifications",
  },
  twitter: {
    title: "Certifications & Achievements | Aksh Thakkar",
    description:
      "ServiceNow CAD & CSA, AWS Cloud Foundations, NPTEL IIT Kharagpur, and engineering achievements.",
  },
};

export default function CertificationsLayout({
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
