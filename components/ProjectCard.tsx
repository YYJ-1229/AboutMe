import Link from "next/link";
import type { Project } from "@/data/profile";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <div>
        <h3 className="card-title">
          {project.slugYN ? (
            <Link href={`/work/${project.slug}`} className="card-link">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <p className="card-meta">
          <span>{project.year}</span>
          {project.slugYN && <span className="detail-flag">상세 →</span>}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-link"
            >
              GitHub ↗
            </a>
          )}
        </p>

        <p className="card-metric-value">
          {project.metric.value}
          <span
            className="card-meta"
            style={{ display: "block", marginTop: 2 }}
          >
            {project.metric.label}
          </span>
        </p>
      </div>

      <div>
        <p className="card-summary">{project.summary}</p>
        <ul className="tags">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
