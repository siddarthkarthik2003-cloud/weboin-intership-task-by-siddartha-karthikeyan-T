import Image from "next/image";
import type { Project } from "@/lib/constants";

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <a
      href={project.href}
      id={`project-${project.id}`}
      className="group relative block overflow-hidden rounded-2xl aspect-[4/3]"
    >
      <Image
        src={project.imageUrl}
        alt={project.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Text revealed on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-xs uppercase tracking-widest text-accent-glow mb-1">
          {project.category}
        </p>
        <h3 className="font-display text-lg font-bold text-white">
          {project.title}
        </h3>
      </div>
    </a>
  );
}
