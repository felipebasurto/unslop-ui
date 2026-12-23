import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button, ProjectsSkeleton, Spinner } from "./ui";

type Project = { id: string; name: string; unread: number; archived: boolean };

type Props = {
  projects: Project[];
  loading: boolean;
  canCreate: boolean;
  onCreate: () => void;
  onArchive: (id: string) => void;
};

export function Projects({ projects, loading, canCreate, onCreate, onArchive }: Props) {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<"active" | "archived">("active");
  const workspace = searchParams.get("workspace");

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl p-8">
        <Spinner />
        <ProjectsSkeleton />
      </main>
    );
  }

  const visible = projects.filter((project) => project.archived === (tab === "archived"));

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Projects</h1>
        {canCreate && <Button variant="primary" onClick={onCreate}>Create project</Button>}
      </header>
      <p className="mt-1 text-sm">{projects.length} projects in total</p>
      <div role="tablist" className="mt-6 flex gap-4">
        <button role="tab" aria-selected={tab === "active"} className={tab === "active" ? "font-bold" : "font-normal"} onClick={() => setTab("active")}>
          Active
        </button>
        <button role="tab" aria-selected={tab === "archived"} className={tab === "archived" ? "font-bold" : "font-normal"} onClick={() => setTab("archived")}>
          Archived
        </button>
      </div>
      <ul className="mt-4 divide-y">
        {visible.map((project) => (
          <li key={project.id} className="flex items-center gap-4 py-3">
            <span>{project.name}</span>
            {project.unread > 0 && <span aria-label="Unread comments">{project.unread}</span>}
            <button className="ml-auto" onClick={() => onArchive(project.id)}>Archive</button>
            <Link to={`/projects/${project.id}?workspace=${workspace}`} className="text-sm underline">View</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
