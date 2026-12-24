"use client";

import { useLayoutEffect } from "react";

type Props = {
  className: string;
  section: string;
  page: string;
};

/** Applies per-page body classes and data-* attrs from the legacy HTML. */
export function TeeshotBodySetup({ className, section, page }: Props) {
  useLayoutEffect(() => {
    const prevClass = document.body.className;
    const prevSection = document.body.dataset.section;
    const prevPage = document.body.dataset.page;

    document.body.className = className;
    document.body.dataset.section = section;
    document.body.dataset.page = page;

    return () => {
      document.body.className = prevClass;
      if (prevSection === undefined) delete document.body.dataset.section;
      else document.body.dataset.section = prevSection;
      if (prevPage === undefined) delete document.body.dataset.page;
      else document.body.dataset.page = prevPage;
    };
  }, [className, section, page]);

  return null;
}