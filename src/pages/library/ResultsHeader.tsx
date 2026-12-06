interface ResultsHeaderProps {
  category: string;
  query: string;
  count: number;
}

export function ResultsHeader({ category, query, count }: ResultsHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
      <h2 className="font-medium">{category}{query && ` · Results for “${query}”`}</h2>
      <span>{count.toString().padStart(2, "0")} components</span>
    </div>
  );
}
