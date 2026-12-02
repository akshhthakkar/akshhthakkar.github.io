"use client";

import Link from "next/link";
import React from "react";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import { Award, CheckCircle } from "lucide-react";

type CertType =
  | "simulation"
  | "hackathon"
  | "certification"
  | "education"
  | "training"
  | "internship"
  | "award"
  | "startup"
  | "workshop";

// Certifications in chronological order (Newest -> Oldest)
const certifications: {
  title: string;
  issuer: string;
  description: string;
  link: string;
  date: string;
  verifyUrl?: string;
  type: CertType;
}[] = [
    {
      title: "NPTEL: Introduction to Internet of Things (Elite Silver)",
      issuer: "NPTEL · IIT Kharagpur",
      description:
        "Completed the 12-week NPTEL certification course (Jul–Oct 2026) with an 82% consolidated score (25/25 online assignments, 57/75 proctored exam) across 82,864 candidates.",
      link: "/images/NPTEL_IoT.pdf",
      date: "2026",
      type: "certification",
    },
    {
      title: "Certified Application Developer (CAD)",
      issuer: "ServiceNow",
      description:
        "Certified to build and ship apps on the ServiceNow platform — custom data models, UIs, scripted business logic, security controls, and third-party integrations.",
      link: "/images/ServiceNow_CAD.pdf",
      date: "2026",
      verifyUrl:
        "https://www.credly.com/badges/2eb90a55-541b-4879-954c-148f3cee638c/public_url",
      type: "certification",
    },
    {
      title: "Certified System Administrator (CSA)",
      issuer: "ServiceNow",
      description:
        "Certified to administer and maintain the ServiceNow platform — app configuration, database management, workflow automation, self-service portals, and system integrations.",
      link: "/images/ServiceNow_CSA.pdf",
      date: "2026",
      verifyUrl:
        "https://www.credly.com/badges/8839b902-5ae7-4a06-b358-879ebf0c5838/public_url",
      type: "certification",
    },
    {
      title: "Software Engineering Job Simulation",
      issuer: "Forage",
      description:
        "Completed JPMorganChase's Software Engineering Job Simulation on Forage with hands-on experience in Kafka, Spring Boot microservices, REST APIs, JPA, and testing.",
      link: "/images/JP Morgan Chase.pdf",
      date: "2026",
      type: "simulation",
    },
    {
      title: "Vibe Hack 2.0",
      issuer: "Hack With India",
      description:
        "Secured a position among the Top 5,000 teams out of 25,000 at BuildWithIndia Vibe Hack 2.0 Hackathon, demonstrating strong problem-solving, teamwork, and real-world tech skills.",
      link: "/images/Devnovate.pdf",
      date: "2026",
      type: "hackathon",
    },
    {
      title: "AWS Solutions Architecture Job Simulation",
      issuer: "Forage",
      description:
        "Completed an AWS Solutions Architecture job simulation focused on designing scalable, highly available cloud architectures.",
      link: "/images/Solutions Architecture Job Simulation.pdf",
      date: "2026",
      type: "simulation",
    },
    {
      title: "AWS Cloud Foundations",
      issuer: "AWS",
      description:
        "AWS Cloud Foundations certification covering core cloud concepts and foundational AWS services",
      link: "/images/AWS_Academy_Graduate_Cloud_Foundations.pdf",
      date: "2025",
      verifyUrl:
        "https://www.credly.com/badges/5ed2f142-4ae8-46dd-9ac2-c9b13962cf1d",
      type: "certification",
    },
    {
      title: "Diploma in Computer Engineering",
      issuer: "Silver Oak University",
      description: "Completed Diploma in Computer Engineering with 10 CGPA.",
      link: "/images/Diploma Certificate .pdf",
      date: "2024",
      type: "education",
    },
    {
      title: "Smart Coder (DSA)",
      issuer: "Smart Interviews",
      description:
        "Data Structures and Algorithms training in 40 Day Impact course.",
      link: "/images/Smart Interviews Certificate.pdf",
      date: "2025",
      type: "training",
    },
    {
      title: "Listening Skills Finalist",
      issuer: "Global Fun Fest",
      description: "Finalist in the Listening Skills event at Global Fun Fest",
      link: "/images/Listening.pdf",
      date: "2024",
      type: "award",
    },
    {
      title: "MERN Stack Internship",
      issuer: "One Technologies",
      description: "6-month internship delivering a full-stack web application.",
      link: "/images/OneTechnologies.pdf",
      date: "2024",
      type: "internship",
    },
    {
      title: "Ideathon Winner",
      issuer: "Ideathon 2023",
      description: "Secured 1st place in Ideathon competition leading a team.",
      link: "/images/Ideathon.pdf",
      date: "2023",
      type: "award",
    },
    {
      title: "Startup Incubation",
      issuer: "Ignite",
      description: "Startup idea incubated at Ignite, secured ₹2L funding.",
      link: "/images/Startup Incubation.jpg",
      date: "2023",
      type: "startup",
    },
    {
      title: "Ignite Internship",
      issuer: "Ignite Incubation Centre",
      description: "15-day internship working on startup idea validation.",
      link: "/images/Ignite Internship Certificate .pdf",
      date: "2023",
      type: "internship",
    },
    {
      title: "Computer Networks Workshop",
      issuer: "Workshop",
      description: "Hands-on experience in Computer Networks.",
      link: "/images/CN Workshop.pdf",
      date: "2023",
      type: "workshop",
    },
    {
      title: "Python Programming",
      issuer: "C-DAC",
      description: "Completed 100+ hours of training in python with A+ grade.",
      link: "/images/Python - A.pdf",
      date: "2023",
      type: "training",
    },
    {
      title: "Multilingual Programming",
      issuer: "C-DAC",
      description:
        "C, C++, Java, JS, HTML, CSS course (144+ hours) with A grade.",
      link: "/images/Multilingual.pdf",
      date: "2022",
      type: "training",
    },
  ];

const typeStyles: Record<CertType, { label: string; classes: string }> = {
  simulation: {
    label: "Simulation",
    classes: "bg-teal-500/10 text-teal-400 border-teal-500/30",
  },
  hackathon: {
    label: "Hackathon",
    classes: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  },
  certification: {
    label: "Certification",
    classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  education: {
    label: "Education",
    classes: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  },
  training: {
    label: "Training",
    classes: "bg-zinc-500/10 text-zinc-400 border-zinc-500/30",
  },
  internship: {
    label: "Internship",
    classes: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  },
  award: {
    label: "Award",
    classes: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  },
  startup: {
    label: "Startup",
    classes: "bg-violet-500/10 text-violet-400 border-violet-500/30",
  },
  workshop: {
    label: "Workshop",
    classes: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  },
};

// Group by year
const groupedByYear = certifications.reduce<
  Record<string, typeof certifications>
>((acc, cert) => {
  if (!acc[cert.date]) acc[cert.date] = [];
  acc[cert.date].push(cert);
  return acc;
}, {});
const years = Object.keys(groupedByYear).sort(
  (a, b) => Number(b) - Number(a)
);

export default function CertificationsPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <div className="relative pb-16 min-h-screen overflow-hidden">
      <Navigation />

      <div className="px-4 sm:px-6 pt-24 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-28 lg:pt-32">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Certifications
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-400">
            A timeline of my learning journey, achievements, and recognitions.
          </p>
        </div>

        <div className="w-full h-px bg-zinc-800" />

        {/* Year-grouped sections */}
        <div className="space-y-16">
          {years.map((year) => (
            <motion.div
              key={year}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              {/* Year header */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-xl font-bold text-zinc-200 font-display">
                  {year}
                </span>
                <div className="flex-1 h-px bg-zinc-800" />
                <span className="text-xs text-zinc-600 font-mono">
                  {groupedByYear[year].length} item
                  {groupedByYear[year].length > 1 ? "s" : ""}
                </span>
              </div>

              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {groupedByYear[year].map((cert, index) => {
                  const ts = typeStyles[cert.type];
                  return (
                    <motion.div key={index} variants={item} className="h-full">
                      <Card>
                        <article className="relative flex flex-col justify-between gap-4 w-full h-full p-5 md:p-6">
                          <div>
                            {/* Top row: year + issuer + type badge */}
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border uppercase tracking-wider ${ts.classes}`}
                                >
                                  {ts.label}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                                <Award className="w-3.5 h-3.5" />
                                {cert.issuer}
                              </div>
                            </div>

                            <Link
                              href={cert.link}
                              target="_blank"
                              className="block group mt-3"
                            >
                              <h2 className="text-base font-bold text-zinc-100 group-hover:text-white font-display leading-snug">
                                {cert.title}
                              </h2>
                              <p className="mt-2 leading-6 text-zinc-400 group-hover:text-zinc-300 text-xs">
                                {cert.description}
                              </p>
                            </Link>
                          </div>

                          {/* Footer */}
                          <div className="flex justify-between items-center pt-3 border-t border-zinc-800/60">
                            <Link
                              href={cert.link}
                              target="_blank"
                              className="text-zinc-400 hover:text-zinc-100 text-xs flex items-center gap-1 transition-colors"
                            >
                              View Certificate <span aria-hidden="true">&rarr;</span>
                            </Link>
                            {cert.verifyUrl && (
                              <Link
                                href={cert.verifyUrl}
                                target="_blank"
                                className="flex items-center gap-1 px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-medium rounded-full border border-green-500/20 hover:bg-green-500/20 transition-colors"
                              >
                                <CheckCircle className="w-3 h-3" />
                                Verify
                              </Link>
                            )}
                          </div>
                        </article>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
