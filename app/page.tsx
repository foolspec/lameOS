"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import BootScreen from "@/components/BootScreen";
import LoginScreen from "@/components/LoginScreen";
import Desktop from "@/components/Desktop";

function MobileFallback() {
  return (
    <div className="mobile-only-screen">
      <div className="mobile-only-card">
        <div className="mobile-only-code">404</div>
        <div className="mobile-only-title">sorry this is a desktop visual experience only!</div>
        <div className="mobile-only-text">
          try seeing some of my other mobile compatible sites though!
        </div>

        <div className="mobile-site-bubbles">
          <button className="mobile-site-bubble abt" onClick={() => window.open("https://abt.rip", "_blank")}>
            abt.rip
          </button>
          <button className="mobile-site-bubble fool" onClick={() => window.open("https://fool.rip", "_blank")}>
            fool.rip
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [stage, setStage] = useState<"boot" | "login" | "desktop">("boot");
  const [isMobileLike, setIsMobileLike] = useState(false);

  useEffect(() => {
    const check = () => {
      const narrow = window.innerWidth < 900;
      const touch = window.matchMedia("(pointer: coarse)").matches;
      setIsMobileLike(narrow || touch);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const content = useMemo(() => {
    if (isMobileLike) return <MobileFallback />;
    if (stage === "boot") return <BootScreen onFinish={() => setStage("login")} />;
    if (stage === "login") return <LoginScreen onUnlock={() => setStage("desktop")} />;
    return <Desktop onRestart={() => setStage("boot")} onLock={() => setStage("login")} />;
  }, [stage, isMobileLike]);

  return <AnimatePresence mode="wait">{content}</AnimatePresence>;
}
