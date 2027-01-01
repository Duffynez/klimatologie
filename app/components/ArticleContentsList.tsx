import styles from "./ArticleContents.module.css";

// Seznam oddílů a pododdílů článku. Používají ho všechny tři podoby obsahu: sbalený blok pod
// hlavičkou článku, sloupec vedle textu a panel plovoucího tlačítka. Pododdíly jsou v nativním
// prvku details, takže se rozbalují i bez JavaScriptu.

export type ContentsLink = { id: string; title: string };
/** `generated`: kotvu nadpisu přiděluje až prohlížeč (articleHeadingIds.ts). */
export type ContentsPart = ContentsLink & { generated?: boolean };
/** `kind` odlišuje Shrnutí a blok Kam dál od běžných oddílů. */
export type ContentsSection = ContentsLink & { parts: ContentsPart[]; kind?: "summary" | "next" };

export function ContentsList({ sections, className, isOpen, onToggle, onNavigate, current, currentSection }: {
  sections: ContentsSection[];
  className?: string;
  /** Má být seznam pododdílů oddílu rozbalený? */
  isOpen: (sectionId: string) => boolean;
  onToggle?: (sectionId: string, open: boolean) => void;
  onNavigate?: (id: string) => void;
  /** Kotva právě čteného nadpisu a kotva oddílu, do kterého patří. */
  current?: string | null;
  currentSection?: string | null;
}) {
  return (
    <ol className={`${styles.list}${className ? ` ${className}` : ""}`}>
      {sections.map((section) => {
        const open = isOpen(section.id);
        // Sbalený oddíl zvýrazní sám sebe, i když čtenář čte některý jeho pododdíl.
        const sectionIsCurrent = current === section.id || (currentSection === section.id && !open);
        return (
          <li key={section.id} data-kind={section.kind} className={section.parts.length ? styles.withParts : undefined}>
            <a
              href={`#${section.id}`}
              data-contents-level="2"
              data-within={currentSection === section.id ? "" : undefined}
              aria-current={sectionIsCurrent ? "location" : undefined}
              onClick={onNavigate ? () => onNavigate(section.id) : undefined}
            >
              {section.title}
            </a>
            {section.parts.length ? (
              <details
                open={open}
                data-generated-only={section.parts.every((part) => part.generated) ? "" : undefined}
                onToggle={onToggle ? (event) => onToggle(section.id, event.currentTarget.open) : undefined}
              >
                <summary><span className={styles.srOnly}>Pododdíly oddílu {section.title}</span></summary>
                <ol>
                  {section.parts.map((part) => (
                    <li key={part.id} data-generated={part.generated ? "" : undefined}>
                      <a
                        href={`#${part.id}`}
                        data-contents-level="3"
                        aria-current={current === part.id ? "location" : undefined}
                        onClick={onNavigate ? () => onNavigate(part.id) : undefined}
                      >
                        {part.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
