type HtmlIslandProps = {
  html: string;
  /** Use display:contents so wrapper does not affect layout (closer to raw <body> children). */
  displayContents?: boolean;
};

/**
 * Renders verbatim HTML from Gita.html fragments (STEP 4).
 * Inline attributes (onclick, style, class) are preserved; <script> blocks were stripped at extract time.
 */
export function HtmlIsland({
  html,
  displayContents = true,
}: HtmlIslandProps) {
  return (
    <div
      suppressHydrationWarning
      style={displayContents ? { display: "contents" } : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
