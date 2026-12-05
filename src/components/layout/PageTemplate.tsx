"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { unlocalizedPath } from "@/lib/i18n";

const PageEntranceContext = createContext(true);
let previousPagePath: string | undefined;

export function usePageEntranceAnimation() {
  return useContext(PageEntranceContext);
}

export default function PageTemplate({ children }: { children: React.ReactNode }) {
  const path = unlocalizedPath(usePathname());
  const [animateEntrance] = useState(() => previousPagePath !== path);

  useEffect(() => {
    previousPagePath = path;
  }, [path]);

  return (
    <PageEntranceContext.Provider value={animateEntrance}>
      <motion.div
        initial={animateEntrance ? { opacity: 0, y: 15 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        data-page-entrance={animateEntrance}
        className="w-full"
      >
        {children}
      </motion.div>
    </PageEntranceContext.Provider>
  );
}
