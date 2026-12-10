"use client";

import type { MouseEvent, ReactNode } from "react";

/** Email me. A mailto link does nothing on a computer with no mail app, so on a computer (a fine pointer that can
 *  hover) the press opens a new Gmail message in a new tab instead. On a phone the mailto link stays: it opens the
 *  mail app, Gmail's included. Without script it is the plain mailto link. */
export function EmailLink({ address, className, children }: { address: string; className?: string; children: ReactNode }) {
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    event.preventDefault();
    window.open(gmail, "_blank", "noopener,noreferrer");
  };

  return (
    <a className={className} href={`mailto:${address}`} onClick={onClick}>
      {children}
    </a>
  );
}
