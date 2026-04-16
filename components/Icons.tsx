import React from "react";

export type IconName =
  | "folder"
  | "file"
  | "globe"
  | "notes"
  | "terminal"
  | "camera"
  | "settings"
  | "messages"
  | "about"
  | "wifi"
  | "battery"
  | "appearance"
  | "display"
  | "wallpaper"
  | "sound"
  | "notifications"
  | "privacy"
  | "dock"
  | "focus"
  | "control"
  | "general"
  | "accessibility"
  | "downloads"
  | "trash"
  | "loogle"
  | "bluetooth"
  | "airdrop"
  | "stickies";

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const props = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" } as const;

  switch (name) {
    case "folder":
      return (
        <svg className={className} viewBox="0 0 64 48" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="folderBodyGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#8ad7ff" />
              <stop offset="100%" stopColor="#2aa8f7" />
            </linearGradient>
            <linearGradient id="folderTopGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#b8ebff" />
              <stop offset="100%" stopColor="#67cfff" />
            </linearGradient>
          </defs>
          <path d="M7 14a4 4 0 0 1 4-4h14l4 5h24a4 4 0 0 1 4 4v17a6 6 0 0 1-6 6H13a6 6 0 0 1-6-6V14z" fill="url(#folderBodyGrad)" />
          <path d="M7 16.5h50a5 5 0 0 0-5-5H29.5l-4-5H11a4 4 0 0 0-4 4v6z" fill="url(#folderTopGrad)" />
          <path d="M10 18h44" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 40h38" stroke="rgba(0,0,0,0.08)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
case "file":
      return (
        <svg {...props}>
          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6M9 17h4" />
        </svg>
      );
    case "globe":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "notes":
      return (
        <svg {...props}>
          <rect x="5" y="4" width="14" height="16" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "stickies":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="stickiesGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff3a0" />
              <stop offset="100%" stopColor="#f2cf4f" />
            </linearGradient>
          </defs>
          <path d="M5 4h12a3 3 0 0 1 3 3v9a4 4 0 0 1-4 4H8a3 3 0 0 1-3-3V4z" fill="url(#stickiesGrad)" stroke="rgba(0,0,0,0.08)" strokeWidth="1"/>
          <path d="M16 20v-4a2 2 0 0 1 2-2h2" fill="rgba(0,0,0,0.08)"/>
          <path d="M8 9h7M8 12h6M8 15h4" stroke="#c9a53a" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M14.5 16 20 20" stroke="rgba(0,0,0,0.08)" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      );
    case "terminal":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m7 10 3 2-3 2" />
          <path d="M12 15h5" />
        </svg>
      );
    case "camera":
      return (
        <svg {...props}>
          <path d="M6 8h2l1.5-2h5L16.5 8H18a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6h.2a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6z" />
        </svg>
      );
    case "messages":
      return (
        <svg {...props}>
          <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </svg>
      );
    case "about":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 10v5" />
          <path d="M12 7h.01" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...props}>
          <path d="M3 9c6-6 12-6 18 0" />
          <path d="M6.5 12.5c3.6-3.6 7.4-3.6 11 0" />
          <path d="M10 16c1.4-1.4 2.6-1.4 4 0" />
          <circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "battery":
      return (
        <svg {...props}>
          <rect x="3" y="7" width="16" height="10" rx="2" />
          <path d="M21 10v4" />
          <rect x="5.5" y="9.5" width="9" height="5" rx="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "appearance":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4a8 8 0 0 0 0 16" />
        </svg>
      );
    case "display":
      return (
        <svg {...props}>
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M9 19h6" />
          <path d="M12 16v3" />
        </svg>
      );
    case "wallpaper":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="m7 15 3-3 2 2 4-5 1 1v5H7z" />
          <circle cx="9" cy="9" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "sound":
      return (
        <svg {...props}>
          <path d="M5 10h3l4-4v12l-4-4H5z" />
          <path d="M16 10a3 3 0 0 1 0 4" />
          <path d="M18.5 8a6 6 0 0 1 0 8" />
        </svg>
      );
    case "notifications":
      return (
        <svg {...props}>
          <path d="M12 4a4 4 0 0 1 4 4v2.5c0 .8.3 1.6.8 2.2l1 1.1H6.2l1-1.1c.5-.6.8-1.4.8-2.2V8a4 4 0 0 1 4-4z" />
          <path d="M10 18a2 2 0 0 0 4 0" />
        </svg>
      );
    case "privacy":
      return (
        <svg {...props}>
          <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z" />
          <path d="M10 11a2 2 0 1 1 4 0v2h-4z" />
        </svg>
      );
    case "dock":
      return (
        <svg {...props}>
          <rect x="3" y="14" width="18" height="5" rx="2" />
          <rect x="5" y="6" width="3" height="6" rx="1.2" />
          <rect x="10.5" y="6" width="3" height="6" rx="1.2" />
          <rect x="16" y="6" width="3" height="6" rx="1.2" />
        </svg>
      );
    case "focus":
      return (
        <svg {...props}>
          <path d="M14 3a7 7 0 1 0 7 7A6 6 0 0 1 14 3z" />
        </svg>
      );
    case "control":
      return (
        <svg {...props}>
          <path d="M5 7h10" />
          <circle cx="17" cy="7" r="2" />
          <path d="M9 12h10" />
          <circle cx="7" cy="12" r="2" />
          <path d="M5 17h10" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
    case "general":
      return (
        <svg {...props}>
          <rect x="4" y="5" width="16" height="14" rx="3" />
          <path d="M8 9h8M8 13h5" />
        </svg>
      );
    case "accessibility":
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v5" />
          <path d="M8 10h8" />
          <path d="m10 20 2-5 2 5" />
        </svg>
      );
    case "loogle":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#fff" strokeWidth="1.8" opacity="0.18" />
          <path d="M8 13.5c0 1.9 1.5 3.5 3.5 3.5 1 0 1.9-.3 2.6-.9" stroke="#4aa3ff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14.5 16.1 17 18.5" stroke="#7b6dff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8.7 9.2a3.5 3.5 0 0 1 5.8-1" stroke="#ff5e98" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M15.3 8.2A3.5 3.5 0 0 1 16 10" stroke="#30b36c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 12h6.2" stroke="#f7b731" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "bluetooth":
      return (
        <svg {...props}>
          <path d="M12 4v16" />
          <path d="m8.5 7 7 5-7 5 7-5-7-5z" />
        </svg>
      );
    case "airdrop":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.2" />
          <path d="M8.2 15.8a5.4 5.4 0 0 1 0-7.6" />
          <path d="M15.8 8.2a5.4 5.4 0 0 1 0 7.6" />
          <path d="M5.6 18.4a9.1 9.1 0 0 1 0-12.8" />
          <path d="M18.4 5.6a9.1 9.1 0 0 1 0 12.8" />
        </svg>
      );
    case "downloads":
      return (
        <svg {...props}>
          <path d="M4 7.5a2 2 0 0 1 2-2h4l1.5 2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
          <path d="M12 9v6" />
          <path d="m9.5 12.5 2.5 2.5 2.5-2.5" />
        </svg>
      );
    case "trash":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <g className="trash-lid-group">
            <path className="trash-lid" d="M8 5h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path className="trash-lid" d="M9.5 5V3.8h5V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <path className="trash-body" d="M7.4 6.2h9.2l-.8 12.2a1.5 1.5 0 0 1-1.5 1.4h-4.6a1.5 1.5 0 0 1-1.5-1.4z" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 9.5v6.8M14 9.5v6.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return <svg {...props}><circle cx="12" cy="12" r="8" /></svg>;
  }
}
