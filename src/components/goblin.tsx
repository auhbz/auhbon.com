"use client";

import { useSyncExternalStore } from "react";
import { advanceHide, DEFAULT_FUN, funActive, getFun, HIDE_SPOTS, subscribeFun } from "@/lib/fun";
import { burst, sound, toast } from "@/lib/fx";
import { reveal } from "@/components/easter-eggs";

const noSubscribe = () => () => {};
const useMounted = () => useSyncExternalStore(noSubscribe, () => true, () => false);

/** The same goblin who fetches slingshot rocks, drawn as SVG. */
function GoblinArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Body: a little brown tunic. */}
      <ellipse cx="32" cy="50" rx="11" ry="10" fill="var(--gob-tunic, #7a4a22)" />
      {/* Ears. */}
      <path d="M20 26 L3 14 L21 33 Z M44 26 L61 14 L43 33 Z" fill="var(--gob-ear, #5fa83a)" />
      {/* Head. */}
      <circle cx="32" cy="29" r="14" fill="var(--gob-skin, #6cb447)" />
      <circle cx="26.5" cy="27" r="3" fill="var(--gob-eye, #ffe14d)" />
      <circle cx="37.5" cy="27" r="3" fill="var(--gob-eye, #ffe14d)" />
      <circle cx="27.3" cy="27.4" r="1.3" fill="var(--gob-dark, #1d3a0e)" />
      <circle cx="38.3" cy="27.4" r="1.3" fill="var(--gob-dark, #1d3a0e)" />
      {/* A toothy grin. */}
      <path d="M25 34 Q32 40 39 34" fill="none" stroke="var(--gob-dark, #1d3a0e)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M29 35.6 L30 38 L31 36.2 M33 36.2 L34 38 L35 35.6" fill="var(--gob-teeth, #fff)" stroke="var(--gob-teeth, #fff)" strokeWidth="0.8" />
    </svg>
  );
}

/**
 * One of the goblin's hiding places. He only peeks out in Fun mode while Bells
 * & whistles is on (the clean site stays clean). Find him in all three for a secret.
 */
export function GoblinSpot({ spot }: { spot: number }) {
  const mounted = useMounted();
  const fun = useSyncExternalStore(subscribeFun, getFun, () => DEFAULT_FUN);
  if (!mounted || !funActive(fun) || !fun.funSeen || fun.hideSpot !== spot) return null;

  return (
    <button
      type="button"
      data-goblin-spot={spot}
      aria-label="Something is peeking out"
      className="goblin-spot"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        burst("sparks", r.left + r.width / 2, r.top + r.height / 2);
        const next = advanceHide();
        if (next >= HIDE_SPOTS) reveal("goblin", "You found the goblin every time. He gives up!");
        else {
          sound("pop");
          toast(`Found him! He ran off to hide somewhere else. (${next} of ${HIDE_SPOTS})`);
        }
      }}
    >
      <GoblinArt className="goblin-spot-art" />
    </button>
  );
}
