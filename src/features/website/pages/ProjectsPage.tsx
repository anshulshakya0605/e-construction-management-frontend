import { useMemo, useState } from "react";

type ProjectType =
  | "HOME"
  | "SCHOOL"
  | "COLLEGE"
  | "HOTEL"
  | "HOSPITAL"
  | "PRIVATE_COMPANY"
  | "VILLA";

type ProjectStatus = "COMPLETED" | "ONGOING" | "UPCOMING";

type Project = {
  id: number;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  city: string;
  area: string;
  contractor: string;
  description: string;
  image: string;
  progress: number;
  completionDate: string;
};

const categories: ProjectType[] = [
  "HOME",
  "SCHOOL",
  "COLLEGE",
  "HOTEL",
  "HOSPITAL",
  "PRIVATE_COMPANY",
  "VILLA",
];

const categoryLabels: Record<ProjectType, string> = {
  HOME: "Homes",
  SCHOOL: "Schools",
  COLLEGE: "Colleges",
  HOTEL: "Hotels",
  HOSPITAL: "Hospitals",
  PRIVATE_COMPANY: "Private Companies",
  VILLA: "Villas",
};

const statusLabels: Record<ProjectStatus, string> = {
  COMPLETED: "Completed",
  ONGOING: "Ongoing",
  UPCOMING: "Upcoming",
};

const statusStyles: Record<ProjectStatus, string> = {
  COMPLETED: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  ONGOING: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  UPCOMING: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

// Replace demo data with your projects API when ready.
const projects: Project[] = [
  {
    id: 1,
    title: "Modern Family Home",
    type: "HOME",
    status: "ONGOING",
    city: "Noida",
    area: "Sector 62",
    contractor: "Demo Local Contractor",
    description: "Residential construction with modern layouts, durable materials and quality finishing.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    progress: 65,
    completionDate: "December 2026",
  },
  {
    id: 2,
    title: "Community Public School",
    type: "SCHOOL",
    status: "COMPLETED",
    city: "Ghaziabad",
    area: "Indirapuram",
    contractor: "Demo Education Projects",
    description: "School construction with functional classrooms and modern learning facilities.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    progress: 100,
    completionDate: "January 2026",
  },
  {
    id: 3,
    title: "Higher Education Campus",
    type: "COLLEGE",
    status: "ONGOING",
    city: "Greater Noida",
    area: "Knowledge Park",
    contractor: "Demo Campus Builders",
    description: "Academic campus construction with classrooms, laboratories and student facilities.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
    progress: 48,
    completionDate: "June 2027",
  },
  {
    id: 4,
    title: "City Business Hotel",
    type: "HOTEL",
    status: "ONGOING",
    city: "Haridwar",
    area: "Ranipur",
    contractor: "Demo Hospitality Projects",
    description: "Hospitality project covering guest rooms, reception and building services.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    progress: 57,
    completionDate: "March 2027",
  },
  {
    id: 5,
    title: "Community Healthcare Centre",
    type: "HOSPITAL",
    status: "UPCOMING",
    city: "Meerut",
    area: "Modipuram",
    contractor: "Demo Healthcare Projects",
    description: "Healthcare facility planned around patient areas and essential building services.",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80",
    progress: 0,
    completionDate: "October 2027",
  },
  {
    id: 6,
    title: "Local Business Office",
    type: "PRIVATE_COMPANY",
    status: "COMPLETED",
    city: "Delhi",
    area: "Rohini",
    contractor: "Demo Commercial Builders",
    description: "Commercial office construction with functional workspaces and modern interiors.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
    progress: 100,
    completionDate: "February 2026",
  },
  {
    id: 7,
    title: "Independent Luxury Villa",
    type: "VILLA",
    status: "ONGOING",
    city: "Dehradun",
    area: "Rajpur Road",
    contractor: "Demo Villa Contractors",
    description: "Custom villa construction with outdoor spaces and premium finishing.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    progress: 72,
    completionDate: "November 2026",
  },
];

const cardClass =
  "overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectType | "ALL">("ALL");
  const [city, setCity] = useState("ALL");
  const [status, setStatus] = useState<ProjectStatus | "ALL">("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const cities = useMemo(
    () => [...new Set(projects.map((project) => project.city))].sort(),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory = category === "ALL" || project.type === category;
      const matchesCity = city === "ALL" || project.city === city;
      const matchesStatus = status === "ALL" || project.status === status;

      const matchesSearch = [
        project.title,
        project.city,
        project.area,
        project.contractor,
        categoryLabels[project.type],
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      return matchesCategory && matchesCity && matchesStatus && matchesSearch;
    });
  }, [search, category, city, status]);

  const clearFilters = () => {
    setSearch("");
    setCategory("ALL");
    setCity("ALL");
    setStatus("ALL");
  };

  if (selectedProject) {
    const project = selectedProject;

    return (
      <main className="min-h-screen bg-background text-text">
        <section className="relative flex min-h-[350px] items-end overflow-hidden bg-slate-950 px-6 py-12 sm:min-h-[420px]">
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl text-white">
            <button
              onClick={() => setSelectedProject(null)}
              className="mb-8 rounded-lg border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
            >
              ← Back to projects
            </button>
            <span className="text-sm font-semibold text-blue-300">
              {categoryLabels[project.type]} · {statusLabels[project.status]}
            </span>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-sm text-slate-200">
              {project.area}, {project.city}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1.5fr_1fr]">
          <div className={`${cardClass} p-6 sm:p-8`}>
            <h2 className="text-2xl font-bold">Project Overview</h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary">
              {project.description}
            </p>

            <div className="mt-8 flex justify-between text-sm">
              <span className="text-text-secondary">Construction progress</span>
              <strong>{project.progress}%</strong>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-background"
              role="progressbar"
              aria-label="Construction progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={project.progress}
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          <aside className={`${cardClass} h-fit p-6 sm:p-8`}>
            <h2 className="text-xl font-bold">Project Information</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                ["Project Type", categoryLabels[project.type]],
                ["Status", statusLabels[project.status]],
                ["City", project.city],
                ["Local Area", project.area],
                ["Contractor", project.contractor],
                ["Expected Completion", project.completionDate],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-border pb-3">
                  <dt className="text-text-secondary">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-text-secondary">
              Illustrative demo information. Verify project and contractor details before publication.
            </p>
          </aside>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-text transition-colors duration-300">
      {/* Hero */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Our Projects
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Building better spaces.
            <span className="block text-primary">Managing every detail.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-text-secondary">
            Explore residential, educational, commercial and infrastructure
            construction projects across different cities and local areas.
          </p>
          <a
            href="#project-directory"
            className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Explore Projects →
          </a>
        </div>
      </section>

      {/* Project Directory */}
      <section id="project-directory" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Project Directory
              </span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Explore Our Work
              </h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                Find projects by category, location or construction status.
              </p>
            </div>
            <p className="text-sm text-text-secondary" aria-live="polite">
              {filteredProjects.length} projects found
            </p>
          </div>

          {/* Filters */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects, contractors or areas..."
              aria-label="Search projects"
              className={`${inputClass} md:col-span-3`}
            />

            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              aria-label="Filter by city"
              className={inputClass}
            >
              <option value="ALL">All Cities</option>
              {cities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as ProjectStatus | "ALL")
              }
              aria-label="Filter by status"
              className={inputClass}
            >
              <option value="ALL">All Statuses</option>
              <option value="ONGOING">Ongoing</option>
              <option value="COMPLETED">Completed</option>
              <option value="UPCOMING">Upcoming</option>
            </select>

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-text-secondary transition hover:border-primary hover:text-primary"
            >
              Clear Filters
            </button>
          </div>

          {/* Categories */}
          <div className="mt-7 flex flex-wrap gap-2">
            {(["ALL", ...categories] as const).map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-text-secondary hover:border-primary hover:text-primary"
                  }`}
                >
                  {item === "ALL" ? "All Projects" : categoryLabels[item]}
                </button>
              );
            })}
          </div>

          {/* Project Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.length ? (
              filteredProjects.map((project) => (
                <article key={project.id} className={cardClass}>
                  <div className="relative h-56 overflow-hidden bg-background">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[project.status]}`}>
                      {statusLabels[project.status]}
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {categoryLabels[project.type]}
                    </span>
                    <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      📍 {project.area}, {project.city}
                    </p>
                    <p className="mt-4 min-h-16 text-sm leading-6 text-text-secondary">
                      {project.description}
                    </p>

                    <div className="mt-5 flex justify-between text-xs text-text-secondary">
                      <span>Progress</span>
                      <strong className="text-text">{project.progress}%</strong>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                      <span className="text-xs text-text-secondary">
                        {project.completionDate}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/10"
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-border bg-surface px-6 py-16 text-center">
                <h3 className="text-xl font-bold">No Projects Found</h3>
                <p className="mt-3 text-sm text-text-secondary">
                  Try changing your search or filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
