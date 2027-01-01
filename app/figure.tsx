"use client";

import { useEffect, useRef } from "react";
import { mountMonogram } from "./monogram";

export default function Figure() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) return mountMonogram(ref.current);
  }, []);

  return (
    <figure className="monogram" ref={ref}>
      <button
        type="button"
        className="stage"
        aria-label="Replay the SB animation"
        disabled
      />
    </figure>
  );
}
