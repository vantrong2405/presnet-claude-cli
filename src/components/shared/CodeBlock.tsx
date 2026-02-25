interface CodeBlockProps {
  lines: string[];
  className?: string;
  showLineNumbers?: boolean;
  highlightLine?: number;
}

export function CodeBlock({
  lines,
  className = '',
  showLineNumbers = true,
  highlightLine,
}: CodeBlockProps) {
  const parseLine = (line: string): { prefix: string; rest: string } => {
    if (line.trim().startsWith('#')) {
      return { prefix: '#', rest: line.trim().slice(1) };
    }
    if (line.trim().startsWith('-')) {
      return { prefix: '-', rest: line.trim().slice(1) };
    }
    return { prefix: '', rest: line };
  };

  const getLineClass = (line: string): string => {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) return 'text-zinc-500';
    if (trimmed.includes('=>') || trimmed.includes(': ')) return 'text-zinc-300';
    if (trimmed.startsWith('-')) return 'text-zinc-300';
    return 'text-zinc-300';
  };

  return (
    <div className={`font-mono text-sm space-y-0.5 ${className}`}>
      {lines.map((line, index) => {
        const { prefix, rest } = parseLine(line);
        const lineNum = index + 1;
        const isHighlighted = highlightLine === lineNum;

        return (
          <div
            key={index}
            className={`flex gap-2 ${isHighlighted ? 'bg-primary/20 -mx-2 px-2' : ''}`}
            style={{ paddingLeft: showLineNumbers ? '0' : undefined }}
          >
            {showLineNumbers && (
              <span className="text-zinc-600 select-none w-8 text-right text-xs">
                {lineNum}
              </span>
            )}
            <span className={getLineClass(line)}>
              {prefix && <span className="text-zinc-500">{prefix}</span>}
              {rest && (
                <span
                  dangerouslySetInnerHTML={{
                    __html: rest.replace(
                      /'(.*?)'/g,
                      "<span class='text-primary'>'$1'</span>"
                    ),
                  }}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
