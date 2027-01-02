/* eslint-disable @next/next/no-css-tags -- the same files the pages made from content/ load, so they are fetched once */
/** Shared play / my-swings stylesheets (static design tokens). */
export function TpPlayStyles() {
  return (
    <>
      <link rel="stylesheet" href="/shared/tp-play.css?v=11" />
      <link rel="stylesheet" href="/shared/teeshot-theme.css?v=14" />
      <link rel="stylesheet" href="/shared/tp-myswings.css?v=11" />
    </>
  );
}