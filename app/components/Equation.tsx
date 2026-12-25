import { renderToString } from "katex";

function typeset(tex: string, displayMode: boolean) {
  return renderToString(tex, {
    displayMode,
    output: "htmlAndMathml",
    throwOnError: true,
    strict: "error",
    trust: false,
  });
}

/**
 * Each part stays intact, while long equations wrap between complete terms.
 * An optional label names the equation for screen readers and is not shown.
 */
export function Equation({ tex, label }: { tex: string | readonly string[]; label?: string }) {
  const parts = typeof tex === "string" ? [tex] : tex;
  return (
    <div className="article-equation" role={label ? "group" : undefined} aria-label={label}>
      {parts.map((part, index) => (
        <span className="article-equation__part" key={index}
          dangerouslySetInnerHTML={{ __html: typeset(part, true) }} />
      ))}
    </div>
  );
}

export function InlineMath({ tex }: { tex: string }) {
  return <span className="article-math" dangerouslySetInnerHTML={{ __html: typeset(tex, false) }} />;
}
