import type { Testimonial } from "../types/testimonial.types";
interface Props {
  testimonial: Testimonial;
  isActive?: boolean;
}

const categoryLabels: Record<Testimonial["category"], string> = {
  HOME: "Residential",
  SCHOOL: "School",
  COLLEGE: "College",
  HOTEL: "Hotel",
  HOSPITAL: "Hospital",
  PRIVATE_COMPANY: "Commercial",
  VILLA: "Villa",
};

export default function TestimonialCard({
  testimonial,
  isActive = false,
}: Props) {
  const initials = testimonial.clientName
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("");

  const formattedDate = new Date(
    `${testimonial.date}T12:00:00`
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <article
      className={`group flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl border bg-surface p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl ${
        isActive
          ? "border-primary/30 shadow-xl shadow-primary/10"
          : "border-border shadow-sm"
      }`}
    >
      {/* Category */}
      <div className="mb-4 flex shrink-0 items-center justify-between gap-2">

        <span className="max-w-[65%] truncate rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          {categoryLabels[testimonial.category]}
        </span>

        {testimonial.verified && (
          <span className="shrink-0 text-xs font-medium text-emerald-500">
            ✓ Verified
          </span>
        )}

      </div>

      {/* Quote */}
      <div className="mb-2 shrink-0 text-5xl font-bold leading-none text-primary/20">
        “
      </div>

      {/* Feedback */}
      <p
        className="mb-4 min-h-0 flex-1 break-words text-sm leading-6 text-text-secondary"
        style={{
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          WebkitLineClamp: 5,
          overflow: "hidden",
        }}
      >
        {testimonial.feedback}
      </p>

      {/* Rating */}
      <div className="mb-4 flex shrink-0 items-center justify-between gap-2 border-b border-border pb-4">

        <div
          className="flex gap-0.5 text-lg text-amber-400"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index}>
              {index < testimonial.rating ? "★" : "☆"}
            </span>
          ))}
        </div>

        <span className="text-xs font-semibold text-text-secondary">
          {testimonial.rating}/5
        </span>

      </div>

      {/* Client Details */}
      <div className="flex min-w-0 shrink-0 items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
          {initials}
        </div>

        <div className="min-w-0 flex-1">

          <h3 className="truncate text-sm font-bold text-text">
            {testimonial.clientName}
          </h3>

          <p className="mt-0.5 truncate text-xs text-text-secondary">
            {testimonial.designation}
          </p>

          <p className="mt-0.5 truncate text-xs text-text-secondary">
            {testimonial.company}
          </p>

        </div>
      </div>

      {/* Project Details */}
      <div className="mt-4 shrink-0 rounded-xl border border-border bg-background p-3">

        <p className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
          Associated Project
        </p>

        <p className="mt-1 break-words text-sm font-semibold leading-5 text-text">
          {testimonial.projectName}
        </p>

        <p className="mt-2 text-xs text-text-secondary">
          {formattedDate}
        </p>

      </div>
    </article>
  );
}
