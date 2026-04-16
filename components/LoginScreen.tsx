"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FoolLogo from "./FoolLogo";

export default function LoginScreen({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [failed, setFailed] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const submit = () => {
    if (password === "12345") {
      setLeaving(true);
      setTimeout(onUnlock, 850);
      return;
    }
    setFailed(true);
    setTimeout(() => setFailed(false), 650);
  };

  return (
    <motion.div
      key="login"
      className="login-screen"
      initial={{ opacity: 0, scale: 0.975, y: 12, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.7 }}
    >
      <div className="login-wallpaper" />
      <motion.div
        className="sticky-note"
        animate={leaving ? { y: 420, rotate: 18, opacity: 0, scale: 0.84 } : { y: 0, rotate: -4, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 88, damping: 14 }}
      >
        <div className="sticky-tape" />
        <div className="sticky-title">psst</div>
        <div>password: 12345</div>
      </motion.div>

      <motion.div
        className={`login-card ${failed ? "login-card-failed" : ""}`}
        animate={
          failed
            ? { x: [0, -8, 8, -6, 6, 0] }
            : leaving
              ? { opacity: 0, y: -14, scale: 0.985, filter: "blur(8px)" }
              : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: failed ? 0.42 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="login-avatar-wrap">
          <FoolLogo className="login-logo" />
        </div>
        <div className="login-name">lameOS</div>
        <div className="login-sub">enter password to continue</div>

        <div className="login-input-row">
          <input
            className="login-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <motion.button className="glass-button primary" whileTap={{ scale: 0.96 }} whileHover={{ y: -1 }} onClick={submit}>
            →
          </motion.button>
        </div>

        <div className="login-actions">
          <button className="glass-button secondary" onClick={() => setPassword("12345")}>use hint</button>
          <button className="glass-button secondary" onClick={onUnlock}>skip demo</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
