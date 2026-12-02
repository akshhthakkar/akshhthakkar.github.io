import "../global.css";
import { Inter } from "next/font/google";
import LocalFont from "next/font/local";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";
import ClientEffects from "./components/client-effects";

export const metadata: Metadata = {
  metadataBase: new URL("https://akshthakkar.tech"),
  title: {
    default: "Aksh Thakkar — Full-Stack Developer & Co-Founder @Wizuality",
    template: "%s | Aksh Thakkar",
  },
  description:
    "Portfolio of Aksh Thakkar — Co-Founder & CTO at Wizuality, Full-Stack Engineer (React, Next.js, TypeScript, Node.js, FastAPI, PostgreSQL), AWS & ServiceNow Certified.",
  applicationName: "Aksh Thakkar Portfolio",
  category: "technology",
  keywords: [
    "Aksh Thakkar",
    "akshthakkar",
    "akshthakkar.tech",
    "Wizuality",
    "Co-Founder and CTO",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Prisma",
    "Agentic AI",
    "HiveScript",
    "Pay365",
    "Slotify",
    "AWS Certified",
    "ServiceNow CAD",
    "ServiceNow CSA",
    "Parul University",
  ],
  authors: [{ name: "Aksh Thakkar", url: "https://akshthakkar.tech" }],
  creator: "Aksh Thakkar",
  publisher: "Aksh Thakkar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://akshthakkar.tech",
    title: "Aksh Thakkar — Full-Stack Developer & Co-Founder @Wizuality",
    description:
      "Full-Stack Engineer, Co-Founder & CTO at Wizuality, AWS & ServiceNow Certified. Explore projects across 3D visualization, Agentic AI, ERP, HR/Payroll, and multi-tenant SaaS.",
    siteName: "Aksh Thakkar",
    images: [
      {
        url: "/og.png",
        width: 1362,
        height: 482,
        alt: "Aksh Thakkar — Full-Stack Developer & Co-Founder @Wizuality",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aksh Thakkar — Full-Stack Developer & Co-Founder @Wizuality",
    description:
      "Full-Stack Engineer, Co-Founder & CTO at Wizuality, AWS & ServiceNow Certified.",
    images: ["/og.png"],
    creator: "@akshhthakkar",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
    shortcut: "/favicon.png",
  },
  themeColor: "#000000",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: [
      "0N785mehjLD6hgu1uuCopeuZqhQNnjEDEkOl5boDrk8",
      "7WTzwBrUfmv2YeeTAVq50cPYjgRaqGAwwaj_pJ-RTjk",
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://akshthakkar.tech/#website",
      url: "https://akshthakkar.tech",
      name: "Aksh Thakkar",
      description:
        "Portfolio of Aksh Thakkar — Full-Stack Developer, Co-Founder & CTO at Wizuality.",
      publisher: { "@id": "https://akshthakkar.tech/#person" },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://akshthakkar.tech/#person",
      name: "Aksh Thakkar",
      alternateName: "akshhthakkar",
      url: "https://akshthakkar.tech",
      image: "https://akshthakkar.tech/images/profile.png",
      email: "mailto:aksht455@gmail.com",
      jobTitle: "Co-Founder & CTO",
      worksFor: {
        "@type": "Organization",
        name: "Wizuality",
        url: "https://dsavisualization.vercel.app/",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Parul University",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Silver Oak University",
        },
      ],
      knowsAbout: [
        "Full-Stack Web Development",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "FastAPI",
        "Python",
        "PostgreSQL",
        "MongoDB",
        "Prisma",
        "Three.js",
        "Agentic AI",
        "AWS",
        "ServiceNow",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "ServiceNow Certified Application Developer (CAD)",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "ServiceNow Certified System Administrator (CSA)",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Academy Graduate – Cloud Foundations",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "NPTEL Introduction to Internet of Things (Elite + Silver)",
        },
      ],
      sameAs: [
        "https://github.com/akshhthakkar",
        "https://www.linkedin.com/in/akshthakkar",
        "https://twitter.com/akshhthakkar",
        "https://leetcode.com/u/akshthakkar/",
        "https://www.hackerrank.com/profile/akshthakkar",
      ],
    },
  ],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[inter.variable, calSans.variable, "overflow-x-hidden"].join(
        " "
      )}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=G-ZMSWCXJL7W"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body
        className={`bg-black overflow-x-hidden ${
          process.env.NODE_ENV === "development" ? "debug-screens" : ""
        }`.trim()}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ClientEffects />
        <Analytics />
      </body>
    </html>
  );
}
