interface ResultsHeaderProps {
  category: string;
  query: string;
  count: number;
}

export function ResultsHeader({ category, query, count }: ResultsHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
      <span>{category}{query && ` · Results for “${query}”`}</span>
      <span>{count.toString().padStart(2, "0")} components</span>
    </div>
  );
}
