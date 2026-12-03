import { useEffect, useRef, useState, type ReactNode } from "react";
import { reviewsSection, u } from "./content";

type Review = { author: string; rating: number; text: string; authorUrl?: string; reviewUrl?: string };
type ReviewFeed = { source: "google" | "mullins"; reviews: Review[]; overallRating?: number; total?: number; googleMapsUrl: string };

function ReviewCard({ review, copy = false }: { review: Review; copy?: boolean }) {
  return (
    <li className="review-card">
      <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
        <span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
      </span>
      <blockquote>{review.text}</blockquote>
      <div className="review-foot">
        {review.authorUrl && !copy ? <a href={review.authorUrl}>{review.author}</a> : <span>{review.author}</span>}
        {review.reviewUrl && !copy ? <a href={review.reviewUrl}>Google review</a> : <span className="review-badge">Google review</span>}
      </div>
    </li>
  );
}

function ReviewRow({ reviews, reverse }: { reviews: Review[]; reverse?: boolean }) {
  return (
    <div className="review-row" data-reverse={reverse}>
      <div className="review-track">
        <ul className="review-group">{reviews.map((r) => <ReviewCard key={r.author} review={r} />)}</ul>
        {[1, 2].map((g) => (
          <ul className="review-group review-loop" key={g} aria-hidden="true">
            {reviews.map((r) => <ReviewCard key={r.author} review={r} copy />)}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Live Google reviews (via /api/reviews), scrolling in two rows that drift in opposite directions. */
export function Reviews({ ethos }: { ethos: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [feed, setFeed] = useState<ReviewFeed | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = section.current;
    if (!el || !("IntersectionObserver" in window)) { setNear(true); setInView(true); return; }
    const nearIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); nearIo.disconnect(); } }, { rootMargin: "400px 0px" });
    const viewIo = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    nearIo.observe(el); viewIo.observe(el);
    return () => { nearIo.disconnect(); viewIo.disconnect(); };
  }, []);

  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();
    fetch("/api/reviews", { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("Review feed unavailable");
        const data: ReviewFeed = await res.json();
        if (!data.reviews?.length) throw new Error("Review feed empty");
        setFeed(data);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [near]);

  const reviews = feed?.reviews ?? [];
  const mid = Math.ceil(reviews.length / 2);
  const rows = reviews.length >= 12 ? [reviews.slice(0, mid), reviews.slice(mid)]
    : reviews.length > 3 ? [reviews, [...reviews].reverse()]
    : reviews.length ? [reviews] : [];
  const canScroll = reviews.length > 3;
  const animated = canScroll && !reduced && !paused;
  const mapsUrl = feed?.googleMapsUrl || reviewsSection.googleMapsUrl;

  return (
    <section ref={section} id="google-reviews" className="section tone-night reviews" aria-labelledby="reviews-title"
      data-reveal data-animated={animated} data-in-view={inView}>
      <span className="gold-line" aria-hidden="true" />
      <div className="wrap">
        <div className="reviews-head">
          <div>
            <h2 id="reviews-title">{reviewsSection.title}</h2>
            <p className="body-lg">{reviewsSection.body}</p>
            {feed?.source === "google" && typeof feed.overallRating === "number" && (
              <p className="review-summary">★ {feed.overallRating.toFixed(1)} on Google{feed.total ? ` · ${feed.total} reviews` : ""}</p>
            )}
          </div>
          {canScroll && !reduced && (
            <button className="btn btn-outline btn-sm review-toggle" type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
              {paused ? "Play reviews" : "Pause reviews"}
            </button>
          )}
        </div>
      </div>

      {rows.length ? (
        <div className="review-rows">
          {rows.map((row, i) => <ReviewRow key={i} reviews={row} reverse={i === 1} />)}
        </div>
      ) : (
        <p className="wrap review-status" role="status">
          {failed ? <>Read our latest reviews <a href={mapsUrl}>on Google</a>.</> : "Loading client reviews…"}
        </p>
      )}

      <div className="wrap reviews-foot">
        {ethos}
        <div className="stack-links row">
          <a className="text-link" href={mapsUrl}>Read more reviews on Google <span aria-hidden="true">→</span></a>
          <a className="text-link" href={u("/reviews-stories")}>Explore client stories <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
