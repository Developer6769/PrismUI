import { Code2 } from "lucide-react";

const tokenPattern = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|<\/?[A-Za-z][\w.-]*|<\/?|\b(?:import|from|export|function|return|className|const)\b)/g;
const keywordPattern = /^(import|from|export|function|return|className|const)$/;

function tokenClass(token: string) {
  if (token.startsWith('"') || token.startsWith("'")) return "text-amber-300";
  if (token.startsWith("<")) return "text-sky-300";
  if (keywordPattern.test(token)) return "text-violet-300";
  return "";
}

export default function CodeBlock({ code, filename }: { code: string; filename: string }) {
  return (
    <div className="min-h-[26rem] bg-[#0e0e11] text-[#d9d6de]">
      <div className="flex h-10 items-center justify-between border-b border-white/10 px-4 text-xs text-white/50">
        <div className="flex items-center gap-2">
          <Code2 size={13} className="text-violet-300" />
          <span>{filename}</span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">TSX</span>
        </div>
        <span className="hidden sm:inline">React · TypeScript</span>
      </div>
      <pre className="max-h-[34rem] overflow-auto p-5 font-mono text-[13px] leading-6"><code>
        {code.split(tokenPattern).map((token, index) => <span className={tokenClass(token)} key={`${token}-${index}`}>{token}</span>)}
      </code></pre>
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-white/40">
        <span className="inline-flex items-center gap-2"><i className="size-1.5 rounded-full bg-emerald-400" /> All systems look good</span>
        <span>UTF-8 · TypeScript JSX</span>
      </div>
    </div>
  );
}
