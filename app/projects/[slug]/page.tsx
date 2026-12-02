import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { Header } from "./header";
import "./mdx.css";
import { ViewCounter } from "./view-counter";

export const revalidate = 60;

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = allProjects.find((p) => p.slug === params?.slug);
  if (!project) {
    return {};
  }

  const canonicalPath = `/projects/${project.slug}`;
  const publishedTime = project.date
    ? new Date(project.date).toISOString()
    : undefined;

  return {
    title: project.title,
    description: project.description,
    keywords: project.tags ?? undefined,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: `https://akshthakkar.tech${canonicalPath}`,
      title: `${project.title} | Aksh Thakkar`,
      description: project.description,
      publishedTime,
      authors: ["Aksh Thakkar"],
      images: [
        {
          url: "/og.png",
          width: 1362,
          height: 482,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Aksh Thakkar`,
      description: project.description,
      images: ["/og.png"],
    },
  };
}

export async function generateStaticParams(): Promise<Props["params"][]> {
  return allProjects
    .filter((p) => p.published)
    .map((p) => ({
      slug: p.slug,
    }));
}

export default async function PostPage({ params }: Props) {
  const slug = params?.slug;
  const project = allProjects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://akshthakkar.tech",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://akshthakkar.tech/projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://akshthakkar.tech/projects/${project.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: project.url ?? `https://akshthakkar.tech/projects/${project.slug}`,
        ...(project.repository
          ? { codeRepository: `https://github.com/${project.repository}` }
          : {}),
        ...(project.date
          ? { datePublished: new Date(project.date).toISOString() }
          : {}),
        author: {
          "@type": "Person",
          name: "Aksh Thakkar",
          url: "https://akshthakkar.tech",
        },
        ...(project.tags?.length ? { keywords: project.tags.join(", ") } : {}),
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900 via-zinc-400/10 to-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <Header project={project} views={0} />
      <ViewCounter slug={project.slug} trackView={true} />

      <article className="px-4 py-12 mx-auto max-w-4xl prose prose-invert prose-headings:text-zinc-100 prose-p:text-zinc-300 prose-li:text-zinc-300 prose-strong:text-zinc-100 prose-a:text-zinc-100 prose-a:underline hover:prose-a:text-white">
        <Mdx code={project.body.code} />
      </article>
    </div>
  );
}
