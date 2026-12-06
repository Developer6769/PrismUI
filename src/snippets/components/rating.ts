export default `const [rating, setRating] = useState(5);
const [hoveredRating, setHoveredRating] = useState(0);

<fieldset className="grid gap-2">
  <legend className="text-xs font-medium tracking-widest text-zinc-400">HOW WAS YOUR EXPERIENCE?</legend>
  <div role="group" aria-label="Rate your experience" className="flex gap-1 text-2xl" onMouseLeave={() => setHoveredRating(0)}>
    {[1, 2, 3, 4, 5].map((star) => {
      const currentRating = hoveredRating || rating;
      return <button key={star} type="button" aria-label={star + (star === 1 ? " star" : " stars")} aria-pressed={star === rating} onMouseEnter={() => setHoveredRating(star)} onClick={() => setRating(star)} className={star <= currentRating ? "text-amber-400" : "text-zinc-600"}>★</button>;
    })}
  </div>
  <p className="text-xs text-zinc-500">{hoveredRating ? "Preview: " + hoveredRating + " stars" : "Your rating: " + rating + " stars"}</p>
</fieldset>`;
