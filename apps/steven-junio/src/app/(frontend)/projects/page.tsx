import { Card, Inset, Text, Flex, Box, Heading } from "@radix-ui/themes";
import Image from "next/image";
import { ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { projects } from "../../../../data/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Steven Junio's projects",
  alternates: {
    canonical: "/projects",
  },
};

type Project = (typeof projects)[number];

const featuredProjects = projects
  .filter((project) => project.importance >= 9)
  .toSorted((a, b) => b.importance - a.importance);

const earlierProjects = projects
  .filter((project) => project.importance < 9)
  .toSorted((a, b) => b.importance - a.importance);

function ProjectCard({ project }: { project: Project }) {
  const detailsUrl = `/projects/${project.slug}`;
  const action =
    project.liveLabel && project.liveUrl
      ? { label: project.liveLabel, href: project.liveUrl }
      : null;

  const card = (
    <Card className="h-full cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Inset clip="padding-box" side="top" pb="current">
        {"previewVideo" in project && project.previewVideo ? (
          <video
            aria-label={`${project.title} preview`}
            autoPlay
            className="h-48 w-full object-cover"
            loop
            muted
            playsInline
            poster={project.image}
            preload="metadata"
          >
            <source src={project.previewVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            className="h-48 w-full object-cover"
            src={project.image}
            alt={project.title}
            width={400}
            height={300}
          />
        )}
      </Inset>
      <Box p="4">
        <Flex justify="between" align="center">
          <Text size="5" weight="bold">
            {project.title}
          </Text>
          <ChevronRight
            className="text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-gray-700"
            size={20}
          />
        </Flex>
        <Text size="2" color="gray" className="mt-2 line-clamp-2">
          {project.description}
        </Text>
        {action ? (
          <div className="mt-1 flex flex-wrap items-center gap-x-4">
            <a
              href={action.href}
              aria-label={`${action.label} of ${project.title}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-blue-700 after:absolute after:inset-0 hover:underline focus-visible:underline"
            >
              {action.label}
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a
              href={detailsUrl}
              aria-label={`${project.title} details`}
              className="relative z-10 inline-flex min-h-11 items-center text-sm hover:underline focus-visible:underline"
            >
              Details
            </a>
          </div>
        ) : (
          <Text
            size="2"
            className="mt-4 text-blue-500 group-hover:underline"
          >
            View Project Details
          </Text>
        )}
      </Box>
    </Card>
  );

  if (action) {
    return <div className="group relative h-full">{card}</div>;
  }

  return (
    <Link href={detailsUrl} className="group block h-full">
      {card}
    </Link>
  );
}

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project) => (
        <ProjectCard project={project} key={project.slug} />
      ))}
    </div>
  );
}

export default function ProjectPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <Heading as="h1" size="8">
        Selected Work
      </Heading>
      <div id="projects">
        <ProjectGrid items={featuredProjects} />
      </div>

      <section className="mt-14" aria-labelledby="earlier-work">
        <Heading as="h2" size="6" id="earlier-work">
          Earlier Work & Experiments
        </Heading>
        <ProjectGrid items={earlierProjects} />
      </section>
    </main>
  );
}
