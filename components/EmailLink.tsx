"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { copyText } from "@/lib/copy";

const SHOWN_MS = 6000;

/** A mailto link that also works on a computer with no mail app, where a browser silently does nothing with it:
 *  the click copies the address and a note offers Gmail, while a mail app, if there is one, still opens. */
export function EmailLink({
  address,
  className,
  align = "start",
  children,
}: {
  address: string;
  className: string;
  /** Which edge of the button the note lines up with. */
  align?: "start" | "end";
  children: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = () => {
    void copyText(address).then((copied) => {
      if (!copied) return;
      setShown(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setShown(false), SHOWN_MS);
    });
  };

  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;

  return (
    <span className="email-link" data-align={align}>
      <a className={className} href={`mailto:${address}`} onClick={onClick}>
        {children}
      </a>
      <span className="email-note" role="status" data-shown={shown ? "" : undefined}>
        {shown ? (
          <>
            Copied {address} ·{" "}
            <a href={gmail} target="_blank" rel="noreferrer">
              Open Gmail
            </a>
          </>
        ) : null}
      </span>
    </span>
  );
}
