import { useEffect, useState } from "react";
import TestimonialCard from "../testimonials/TestimonialCard";
import { testimonialData } from "../data/testimonial.data";

export default function TestimonialPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonialData.length;

  // Automatic sliding
  useEffect(() => {
    if (total <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [total]);

  // Manual navigation
  const next = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  const previous = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  // Calculate card position
  const getPosition = (index: number) => {
    let position = index - activeIndex;

    if (position > total / 2) position -= total;
    if (position < -total / 2) position += total;

    return position;
  };

  const averageRating = total
    ? (
        testimonialData.reduce((sum, item) => sum + item.rating, 0) /
        total
      ).toFixed(1)
    : "0.0";

  return (
    <main className="min-h-screen bg-background text-text transition-colors duration-300">

      {/* Hero Section */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center sm:py-20">

          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Client Experiences
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            See What Our Clients Say
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
            Discover how our construction management solutions help
            clients plan projects, coordinate teams and achieve
            successful results.
          </p>

        </div>
      </section>

      {/* Testimonial Carousel */}
      <section className="mx-auto max-w-7xl overflow-hidden px-4 py-14 sm:px-6 lg:py-20">

        {total > 0 ? (
          <>
            <div className="relative h-[450px] sm:h-[430px]">

              {testimonialData.map((testimonial, index) => {
                const position = getPosition(index);
                const isActive = position === 0;
                const isVisible = Math.abs(position) <= 1;

                return (
                  <div
                    key={testimonial.id}
                    role="button"
                    tabIndex={isVisible ? 0 : -1}
                    aria-label={`Show testimonial from ${testimonial.clientName}`}
                    aria-pressed={isActive}
                    aria-hidden={!isVisible}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveIndex(index);
                      }
                    }}
                    className={[
                      "absolute left-1/2 top-0 h-full",
                      "w-[88%] sm:w-[65%] md:w-[38%]",
                      "transition-[transform,opacity] duration-700 ease-in-out",
                      "will-change-transform cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                      !isActive ? "hidden md:block" : "",
                    ].join(" ")}
                    style={{
                      transform: `translateX(calc(-50% + ${position * 112}%)) scale(${isActive ? 1 : 0.88})`,
                      opacity: isVisible ? (isActive ? 1 : 0.65) : 0,
                      zIndex: isActive ? 10 : 5,
                      pointerEvents: isVisible ? "auto" : "none",
                    }}
                  >
                    <TestimonialCard
                      testimonial={testimonial}
                      isActive={isActive}
                    />
                  </div>
                );
              })}

            </div>

            {/* Navigation Controls */}
            <div className="mt-8 flex items-center justify-center gap-6">

              <button
                type="button"
                onClick={previous}
                disabled={total <= 1}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-xl text-text transition hover:border-primary hover:bg-primary hover:text-white disabled:opacity-40"
              >
                &#8592;
              </button>

              {/* Pagination */}
              <div className="flex items-center gap-2">
                {testimonialData.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={activeIndex === index}
                    className={`h-2.5 rounded-full transition-all duration-500 ${
                      activeIndex === index
                        ? "w-8 bg-primary"
                        : "w-2.5 bg-text-secondary/30 hover:bg-primary/60"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                disabled={total <= 1}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-xl text-text transition hover:border-primary hover:bg-primary hover:text-white disabled:opacity-40"
              >
                &#8594;
              </button>

            </div>
          </>
        ) : (
          <p className="py-20 text-center text-text-secondary">
            No client testimonials available.
          </p>
        )}

      </section>

      {/* Statistics */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 pb-16 sm:grid-cols-3">

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <p className="text-sm text-text-secondary">Total Reviews</p>
          <h2 className="mt-2 text-3xl font-bold">{total}</h2>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <p className="text-sm text-text-secondary">Average Rating</p>
          <h2 className="mt-2 text-3xl font-bold">
            {averageRating} <span className="text-amber-400">★</span>
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <p className="text-sm text-text-secondary">Verified Clients</p>
          <h2 className="mt-2 text-3xl font-bold">
            {testimonialData.filter((item) => item.verified).length}
          </h2>
        </div>

      </section>
    </main>
  );
}
