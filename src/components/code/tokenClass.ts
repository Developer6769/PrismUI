const keywordPattern = /^(import|from|export|function|return|className|const)$/;

export function tokenClass(token: string) {
  if (token.startsWith('"') || token.startsWith("'")) return "text-amber-300";
  if (token.startsWith("<")) return "text-sky-300";
  if (keywordPattern.test(token)) return "text-violet-300";
  return "";
}
