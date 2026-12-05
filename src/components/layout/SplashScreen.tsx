"use client";

import { useEffect, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useLenis } from "lenis/react";

const SPLASH_ID = "splash-screen";
const SESSION_KEY = "hasLoadedBefore";

function hasSeenSplash(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function markSplashSeen(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, "true");
  } catch {}
}

const splashGate = `try{if(sessionStorage.getItem("${SESSION_KEY}")==="true"){const splash=document.getElementById("${SPLASH_ID}");if(splash)splash.style.display="none";}}catch{}`;

export default function SplashScreen({ label, isInitialHtml }: { label: string; isInitialHtml: boolean }) {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">(isInitialHtml ? "loading" : "done");
  const [percentage, setPercentage] = useState(0);
  const progress = useMotionValue(0);
  const splashActive = phase !== "done";

  useMotionValueEvent(progress, "change", (value) => setPercentage(Math.floor(value * 100)));

  useEffect(() => {
    if (phase !== "loading") return;
    if (hasSeenSplash() || reducedMotion) {
      setPhase("exiting");
      return;
    }

    const animation = animate(progress, [0, 1, 1], {
      duration: 2,
      times: [0, 0.9, 1], // Hold at 100% for the last 200 ms.
      ease: ["easeInOut", "linear"],
      onComplete: () => setPhase("exiting"),
    });
    return () => animation.stop();
  }, [phase, progress, reducedMotion]);

  useEffect(() => {
    if (!splashActive || !lenis || reducedMotion || hasSeenSplash()) return;
    lenis.stop();
    return () => {
      lenis.start();
    };
  }, [splashActive, lenis, reducedMotion]);

  return (
    <>
      <div id={SPLASH_ID} suppressHydrationWarning>
        <AnimatePresence
          onExitComplete={() => {
            markSplashSeen();
            setPhase("done");
          }}
        >
          {phase === "loading" && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-colors duration-300 dark:bg-[#0A0A0A]"
              data-lenis-prevent
            >
              <div className="flex w-full max-w-md flex-col gap-4 px-8">
                <div className="flex items-end justify-between">
                  <span className="font-mono text-4xl font-bold text-gray-900 dark:text-white">{percentage}%</span>
                  <span className="pb-1 text-sm font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
                    {label}
                  </span>
                </div>

                <div
                  className="relative h-[2px] w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800"
                  role="progressbar"
                  aria-label={label}
                  aria-valuenow={percentage}
                >
                  <motion.div
                    className="h-full w-full origin-left bg-black dark:bg-white"
                    style={{ scaleX: progress }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {isInitialHtml && (
        <>
          <noscript><style>{`#${SPLASH_ID} { display: none; }`}</style></noscript>
          <script dangerouslySetInnerHTML={{ __html: splashGate }} />
        </>
      )}
    </>
  );
}
