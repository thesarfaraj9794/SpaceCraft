"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/utils";

/** Page transition: each route fades and settles in on navigation. */
export default function Template({ children }) {
  return (
    // Opacity only: a transform here would break position:fixed overlays (e.g. the project modal).
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}>
      {children}
    </motion.div>
  );
}
