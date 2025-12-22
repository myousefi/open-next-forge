import type { CodeBlockProps } from "basehub/react-code-block";

export const CodeBlock = ({
  snippets,
  childrenTop,
  childrenBottom,
}: CodeBlockProps) => (
  <div>
    {childrenTop}
    {snippets.map((snippet, index) => (
      <pre
        className="overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6"
        key={snippet.id ?? `${index}-${snippet.language ?? "text"}`}
      >
        <code data-language={snippet.language ?? "text"}>{snippet.code}</code>
      </pre>
    ))}
    {childrenBottom}
  </div>
);
