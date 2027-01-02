"use client";

/**
 * A script that runs while the page's HTML is being read, before React starts.
 *
 * It only ever runs from the server's HTML: a browser never runs a script that React adds later, when moving between
 * pages without a reload. There it is given a type browsers and React treat as plain text, so React has nothing to warn
 * about. The page's own code must do the same work when the script did not run.
 */
export function InlineScript({ id, code }: { id: string; code: string }) {
  return (
    <script
      id={id}
      type={typeof window === "undefined" ? undefined : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
