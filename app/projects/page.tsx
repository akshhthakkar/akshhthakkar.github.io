"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import { Eye, Rocket, Sparkles } from "lucide-react";
import { supabase } from "@/util/supabase";

export default function ProjectsPage() {
  const [views, setViews] = useState<Record<string, number>>({});

  // Separate startup projects from regular projects
  const publishedProjects = allProjects.filter((p) => p.published);

  const startupProjects = publishedProjects
    .filter((p) => p.slug === "wizuality")
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime()
    );

  const otherProjects = publishedProjects
    .filter((p) => p.slug !== "wizuality")
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime()
    );

  // Fetch view counts from Supabase
  useEffect(() => {
    const fetchViews = async () => {
      const { data, error } = await supabase
        .from("views")
        .select("slug, count");

      if (error) {
        console.error("Error fetching views:", error);
        return;
      }

      const viewCounts: Record<string, number> = {};
      data?.forEach((view: any) => {
        viewCounts[view.slug] = view.count;
      });

      setViews(viewCounts);
    };

    fetchViews();
  }, [publishedProjects]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="relative pb-16 min-h-screen overflow-hidden">
      <Navigation />

      <div className="px-6 pt-20 mx-auto space-y-12 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Projects &amp; Ventures
          </h2>
          <p className="mt-4 text-zinc-400">
            Products, startups, and full-stack systems I've built and engineered.
          </p>
        </div>

        {/* ─── Startup Section ────────────────────────────────────────── */}
        {startupProjects.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-violet-400" />
                <h3 className="text-xl font-bold tracking-tight text-zinc-100 font-display sm:text-2xl">
                  Startup
                </h3>
              </div>
              <div className="flex-1 h-px bg-zinc-800" />
              <span className="text-xs font-mono text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/20">
                Co-Founder &amp; CTO
              </span>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-8 mx-auto"
            >
              {startupProjects.map((project) => (
                <motion.div key={project.slug} variants={item}>
                  <Card>
                    <Link href={`/projects/${project.slug}`}>
                      <article className="relative w-full h-full p-6 md:p-10 pb-16 md:pb-20 bg-gradient-to-b from-zinc-900/40 via-zinc-950/60 to-zinc-950 border border-violet-500/20 hover:border-violet-500/40 transition-colors rounded-xl">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-zinc-400">
                              {project.date ? (
                                <time
                                  dateTime={new Date(project.date).toISOString()}
                                >
                                  {Intl.DateTimeFormat("en-US", {
                                    dateStyle: "medium",
                                  }).format(new Date(project.date))}
                                </time>
                              ) : (
                                <span>2025 – Present</span>
                              )}
                            </span>
                            <span className="text-zinc-600">·</span>
                            <span className="text-xs text-zinc-400 font-mono">
                              2025 – Present
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-zinc-400 text-xs flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {Intl.NumberFormat("en-US", {
                                notation: "compact",
                              }).format(views[project.slug] || 0)}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-500/20 text-violet-300 border border-violet-400/30 flex items-center gap-1.5 shadow-[0_0_12px_rgba(167,139,250,0.15)]">
                              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                              ₹1.5L Funded
                            </span>
                          </div>
                        </div>

                        <h2 className="mt-4 text-3xl font-bold text-zinc-100 group-hover:text-white sm:text-5xl font-display flex items-center gap-3">
                          {project.title}
                          <Sparkles className="w-6 h-6 text-violet-400 inline" />
                        </h2>

                        <p className="mt-4 text-base md:text-lg leading-relaxed text-zinc-300 group-hover:text-zinc-200 max-w-4xl">
                          {project.description}
                        </p>

                        {/* Tech tags */}
                        {project.tags && project.tags.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.tags.map((tag: string) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="absolute bottom-6 left-6 right-6 md:left-10 md:right-10 flex justify-between items-center">
                          <p className="text-zinc-200 hover:text-zinc-50 text-sm flex items-center gap-1.5 font-medium">
                            Read case study <span aria-hidden="true">&rarr;</span>
                          </p>
                          {project.url && (
                            <span
                              className="text-sm font-medium text-violet-300 hover:text-violet-100 bg-violet-500/10 hover:bg-violet-500/20 px-3.5 py-1.5 rounded-lg border border-violet-500/30 transition-all cursor-pointer flex items-center gap-1"
                              onClick={(e) => {
                                e.preventDefault();
                                window.open(project.url, "_blank");
                              }}
                            >
                              Live Product ↗
                            </span>
                          )}
                        </div>
                      </article>
                    </Link>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* ─── Projects Section ────────────────────────────────────────── */}
        <section className="space-y-6 pt-4">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold tracking-tight text-zinc-100 font-display sm:text-2xl">
              Featured Projects
            </h3>
            <div className="flex-1 h-px bg-zinc-800" />
            <span className="text-xs text-zinc-500 font-mono">
              {otherProjects.length} projects
            </span>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-8 mx-auto lg:grid-cols-2"
          >
            {otherProjects.map((project) => (
              <motion.div key={project.slug} variants={item}>
                <Card>
                  <Link href={`/projects/${project.slug}`}>
                    <article className="relative w-full h-full p-4 md:p-8 pb-16 md:pb-20">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs text-zinc-100">
                          {project.date ? (
                            <time
                              dateTime={new Date(project.date).toISOString()}
                            >
                              {Intl.DateTimeFormat("en-US", {
                                dateStyle: "medium",
                              }).format(new Date(project.date))}
                            </time>
                          ) : (
                            <span>SOON</span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-zinc-500 text-xs flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {Intl.NumberFormat("en-US", {
                              notation: "compact",
                            }).format(views[project.slug] || 0)}
                          </span>
                          <span className="text-zinc-500 text-xs flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                            Featured
                          </span>
                        </div>
                      </div>

                      <h2 className="mt-4 text-2xl md:text-3xl font-bold text-zinc-100 group-hover:text-white font-display">
                        {project.title}
                      </h2>
                      <p className="mt-4 leading-7 text-sm md:text-base duration-150 text-zinc-400 group-hover:text-zinc-300">
                        {project.description}
                      </p>

                      {/* Tech tags */}
                      {project.tags && project.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tags.map((tag: string) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="absolute bottom-4 md:bottom-8 left-4 right-4 md:left-8 md:right-8 flex justify-between items-center">
                        <p className="hidden text-zinc-200 hover:text-zinc-50 text-sm lg:block">
                          Read more <span aria-hidden="true">&rarr;</span>
                        </p>
                        {project.url && (
                          <span
                            className="text-zinc-400 hover:text-zinc-100 text-sm cursor-pointer"
                            onClick={(e) => {
                              e.preventDefault();
                              window.open(project.url, "_blank");
                            }}
                          >
                            Live Demo ↗
                          </span>
                        )}
                      </div>
                    </article>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* GitHub link */}
        <div className="flex justify-center pt-8 pb-8">
          <Link
            href="https://github.com/akshhthakkar"
            target="_blank"
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View all projects on GitHub ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
