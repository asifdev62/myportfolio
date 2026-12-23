const FRONTEND_TECH = ["Next.js", "React", "TypeScript", "Tailwind CSS"];
const BACKEND_TECH = ["Express.js", "Node.js", "REST API", "Zod"];
const DATA_TECH = ["MongoDB"];

interface ProjectArchitectureProps {
  tech: string[];
}

/**
 * A compact, data-driven view of how a project is put together. The layers
 * are derived from the project's own tech list, so the diagram can never
 * claim a technology the case study does not already list.
 */
export default function ProjectArchitecture({ tech }: ProjectArchitectureProps) {
  const frontend = tech.filter((item) => FRONTEND_TECH.includes(item));
  const backend = tech.filter((item) => BACKEND_TECH.includes(item));
  const data = tech.filter((item) => DATA_TECH.includes(item));
  const rest = tech.filter(
    (item) =>
      !FRONTEND_TECH.includes(item) &&
      !BACKEND_TECH.includes(item) &&
      !DATA_TECH.includes(item),
  );

  const layers = [
    {
      step: "01",
      title: "Client",
      detail: "Next.js App Router UI",
      items: frontend,
    },
    {
      step: "02",
      title: "API",
      detail: "Express REST endpoints",
      items: backend,
    },
    {
      step: "03",
      title: "Data",
      detail: "Persistent store",
      items: data,
    },
  ];

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="grid gap-px bg-line md:grid-cols-3">
        {layers.map((layer) => (
          <div key={layer.title} className="bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent">
                {layer.step}
              </span>
              <span aria-hidden="true" className="h-px w-5 bg-accent/40" />
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {layer.title}
              </h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{layer.detail}</p>

            {layer.items.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line/70 bg-surface px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>

      {rest.length > 0 ? (
        <div className="flex flex-col gap-3 border-t border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
          <p className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            Auth &amp; access
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {rest.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
