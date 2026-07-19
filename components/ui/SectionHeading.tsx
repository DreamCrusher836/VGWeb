import { cn } from "./cn";
import { Eyebrow, type EyebrowTone } from "./Eyebrow";
import { HandUnderline } from "./HandUnderline";

/**
 * SectionHeading — eyebrow + h2 title used to open every section.
 *
 * `tone` selects text colors that meet WCAG AA on the target surface:
 *   - dark (light/cream bg) → title pine-700 (8.70:1), eyebrow pine-500
 *   - light (dark/pine bg)  → title white (9.31:1),   eyebrow cream-100
 *   - tan (oak bg)          → title pine-900 (4.20:1 large), eyebrow ink-900
 *
 * NOTE: the spec lists tone as dark|light. `tan` is added because light text
 * fails contrast on the oak surface — see Part 1's contrast notes. The h2 uses
 * font-display/uppercase/tracking from the base layer rule; we only set color,
 * size, alignment, and a 22ch measure to force strong line breaks.
 *
 * `underlineWord` wraps a single word of the title in an original hand-drawn
 * SVG underline. The stroke follows the tone: oak-500 normally, pine-700 on the
 * `tan` surface (oak-on-oak would be invisible).
 */
export type HeadingTone = "dark" | "light" | "tan";
export type HeadingAlign = "left" | "center";

const TITLE_TONE: Record<HeadingTone, string> = {
  dark: "text-pine-700",
  light: "text-white",
  tan: "text-pine-900",
};

const EYEBROW_TONE: Record<HeadingTone, EyebrowTone> = {
  dark: "dark",
  light: "light",
  tan: "tan",
};

const UNDERLINE_STROKE: Record<HeadingTone, string> = {
  dark: "stroke-oak-500",
  light: "stroke-oak-500",
  tan: "stroke-pine-700",
};

export interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  align?: HeadingAlign;
  tone?: HeadingTone;
  /** Wrap one word of the title in a hand-drawn underline. Case-insensitive. */
  underlineWord?: string;
  className?: string;
}

/** Splits the title so one word can carry the hand-drawn underline. */
function UnderlinedTitle({
  title,
  word,
  stroke,
}: {
  title: string;
  word: string;
  stroke: string;
}) {
  const idx = title.toLowerCase().indexOf(word.toLowerCase());
  if (idx === -1) return <>{title}</>;

  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + word.length);
  const after = title.slice(idx + word.length);
  // Glue any characters directly following the word (e.g. a trailing ".") to the
  // underline so punctuation can't orphan onto its own line as a stray glyph.
  const lead = after.match(/^\S+/)?.[0] ?? "";
  const rest = after.slice(lead.length);

  return (
    <>
      {before}
      <span className="whitespace-nowrap">
        <HandUnderline stroke={stroke}>{match}</HandUnderline>
        {lead}
      </span>
      {rest}
    </>
  );
}

export function SectionHeading({
  title,
  eyebrow,
  align = "left",
  tone = "dark",
  underlineWord,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        centered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={EYEBROW_TONE[tone]}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "max-w-[22ch] text-display-lg font-display uppercase",
          TITLE_TONE[tone],
          centered && "mx-auto",
        )}
      >
        {underlineWord ? (
          <UnderlinedTitle
            title={title}
            word={underlineWord}
            stroke={UNDERLINE_STROKE[tone]}
          />
        ) : (
          title
        )}
      </h2>
    </div>
  );
}
