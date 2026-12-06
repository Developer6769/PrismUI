import { useState } from "react";
import { cn } from "../../../utils/cn";
import { DEyebrow } from "../kit/DEyebrow";
import { helper } from "../classes";
import { useAuto } from "../context/useAuto";

export function RatingDemo() {
  const [rating, setRating] = useAuto((step) => [5, 3, 4][step]);
  const [hover, setHover] = useState(0);
  return (
    <div className="grid justify-items-center gap-3">
      <DEyebrow>How was your experience?</DEyebrow>
      <div role="group" aria-label="Rate your experience" onMouseLeave={() => setHover(0)} className="flex gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button key={value} type="button" onMouseEnter={() => setHover(value)} onFocus={() => setHover(value)} onBlur={() => setHover(0)} onClick={() => { setRating(value); setHover(0); }}
            aria-pressed={value === rating} aria-label={`${value} star${value === 1 ? "" : "s"}`}
            className={cn("text-3xl leading-none transition hover:scale-110", value <= (hover || rating) ? "text-amber-400" : "text-d-line")}>★</button>
        ))}
      </div>
      <small className={helper}>{hover ? `Previewing ${hover} star${hover === 1 ? "" : "s"}` : `Your rating: ${rating} stars`}</small>
    </div>
  );
}
