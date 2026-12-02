import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aksh Thakkar via email, LinkedIn, GitHub, or X/Twitter for full-stack engineering, startup collaboration, or consulting.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Aksh Thakkar",
    description:
      "Connect with Aksh Thakkar via email, LinkedIn, GitHub, or send a direct message.",
    url: "https://akshthakkar.tech/contact",
  },
  twitter: {
    title: "Contact | Aksh Thakkar",
    description:
      "Connect with Aksh Thakkar via email, LinkedIn, or GitHub.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
