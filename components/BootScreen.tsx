"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import FoolLogo from "./FoolLogo";

export default function BootScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 2600);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      key="boot"
      className="boot-screen macos-boot-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="macos-boot-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.965 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <FoolLogo className="macos-boot-logo fool-logo" />
        </motion.div>

        <div className="macos-boot-progress">
          <motion.div
            className="macos-boot-progress-fill"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
