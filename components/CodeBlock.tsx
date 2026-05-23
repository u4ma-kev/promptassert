import React from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  showHeader?: boolean;
  title?: string;
}

type Segment = { start: number; end: number; type: string; text: string };

function tokenizeLine(str: string, lineIdx: number): React.ReactNode[] {
  const segments: Segment[] = [];

  const addSegments = (re: RegExp, type: string) => {
    let m: RegExpExecArray | null;
    while ((m = re.exec(str)) !== null) {
      if (!segments.find((s) => m!.index >= s.start && m!.index < s.end)) {
        segments.push({ start: m.index, end: m.index + m[0].length, type, text: m[0] });
      }
    }
  };

  // Order matters: strings first so keywords inside strings aren't highlighted
  addSegments(/("""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*')/g, "string");
  addSegments(/(@\w+)/g, "decorator");
  addSegments(/\b(from|import|def|return|if|else|and|or|not|in|is|None|True|False|class|for|while|try|except|finally|with|as|yield|break|continue|pass|raise|assert|del|global|nonlocal|lambda)\b/g, "keyword");
  addSegments(/\b(print|len|range|str|int|float|list|dict|set|tuple|bool|type|isinstance|hasattr|getattr|sum|min|max|sorted|enumerate|zip|map|filter|abs|round|divmod|pow|chr|ord|hex|bin|oct|repr|vars|dir|open|input|exec|eval)\b/g, "builtin");
  addSegments(/\b([a-z_]\w*)(?=\()/g, "function");
  addSegments(/\b\d+(\.\d+)?\b/g, "number");
  addSegments(/[+\-*/%=<>!&|^~]+/g, "operator");

  segments.sort((a, b) => a.start - b.start);

  const output: React.ReactNode[] = [];
  let cursor = 0;

  for (const seg of segments) {
    if (seg.start > cursor) {
      output.push(<span key={`plain-${lineIdx}-${cursor}`}>{str.slice(cursor, seg.start)}</span>);
    }
    const cls =
      seg.type === "string"
        ? "token-string"
        : seg.type === "decorator"
        ? "token-decorator"
        : seg.type === "keyword"
        ? "token-keyword"
        : seg.type === "function"
        ? "token-function"
        : seg.type === "number"
        ? "token-number"
        : seg.type === "operator"
        ? "token-operator"
        : seg.type === "builtin"
        ? "token-builtin"
        : "";
    output.push(
      <span key={`seg-${lineIdx}-${seg.start}`} className={cls}>
        {seg.text}
      </span>
    );
    cursor = seg.end;
  }

  if (cursor < str.length) {
    output.push(<span key={`tail-${lineIdx}`}>{str.slice(cursor)}</span>);
  }

  return output;
}

function tokenizePython(code: string): React.ReactNode[] {
  // Handle multi-line triple-quoted strings before line-by-line tokenization
  const tripleQuoteRegex = /("""[\s\S]*?""")|('''[\s\S]*?''')/g;
  const multiLineStrings: { start: number; end: number; text: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = tripleQuoteRegex.exec(code)) !== null) {
    multiLineStrings.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
  }

  const lines = code.split("\n");
  const result: React.ReactNode[] = [];
  let globalCursor = 0;
  let inMultiLineString: { text: string; end: number } | null = null;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    const lineStart = globalCursor;
    const lineEnd = globalCursor + line.length;

    // Check if we're inside a multi-line string
    if (inMultiLineString) {
      result.push(
        <span key={lineIdx}>
          <span className="token-string">{line}</span>
          {"\n"}
        </span>
      );
      globalCursor = lineEnd + 1;
      if (globalCursor >= inMultiLineString.end) {
        inMultiLineString = null;
      }
      continue;
    }

    // Check if this line starts a multi-line string
    const ml = multiLineStrings.find((s) => s.start >= lineStart && s.start < lineEnd);
    if (ml && ml.end > lineEnd) {
      inMultiLineString = { text: ml.text, end: ml.end };
      result.push(
        <span key={lineIdx}>
          <span className="token-string">{line}</span>
          {"\n"}
        </span>
      );
      globalCursor = lineEnd + 1;
      continue;
    }

    if (line.trimStart().startsWith("#")) {
      result.push(
        <span key={lineIdx}>
          <span className="token-comment">{line}</span>
          {"\n"}
        </span>
      );
    } else {
      result.push(
        <span key={lineIdx}>
          {tokenizeLine(line, lineIdx)}
          {"\n"}
        </span>
      );
    }
    globalCursor = lineEnd + 1;
  }

  return result;
}

export default function CodeBlock({
  code,
  language = "python",
  showHeader = true,
  title,
}: CodeBlockProps) {
  const trimmed = code.trim();

  return (
    <div
      className="rounded-lg overflow-hidden border text-sm"
      style={{ borderColor: "#1f1f1f", background: "#0d0d0d" }}
    >
      {showHeader && (
        <div
          className="flex items-center justify-between px-4 py-2 border-b"
          style={{ background: "#111111", borderColor: "#1f1f1f" }}
        >
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#fbbf24" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} />
          </div>
          {title && (
            <span className="font-mono text-xs" style={{ color: "#6b7280" }}>
              {title}
            </span>
          )}
          <span className="font-mono text-xs" style={{ color: "#4b5563" }}>
            {language}
          </span>
        </div>
      )}
      <pre
        className="p-5 overflow-x-auto font-mono leading-relaxed"
        style={{ color: "#d1fae5" }}
      >
        <code>{tokenizePython(trimmed)}</code>
      </pre>
    </div>
  );
}
