"use client";
import { motion, MotionConfig } from "framer-motion";

// Fades a section in once when it scrolls into view.
// reducedMotion="user": people with "reduce motion" turned on get no movement, only the fade.
export default function Reveal({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
