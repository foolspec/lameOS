"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FoolLogo from "./FoolLogo";
import { Icon, type IconName } from "./Icons";

type AppKey = "notes" | "terminal" | "camera" | "settings" | "messages" | "about" | "pages" | "stickies";
type WebKey = "abtrip" | "foolrip" | "loogle" | "wiki" | "youtube" | "roblox" | "discord";
type FileKey =
  | "abt-info"
  | "fool-info"
  | "notes-file"
  | "ideas-file"
  | "todo-file"
  | "portfolio-file"
  | "journal-file"
  | "links-file"
  | "roadmap-file"
  | "creator-file"
  | "log1-file"
  | "changes-file"
  | "commentary-file"
  | "virus-file";

type UtilityKey = "folder-downloads" | "trash-window";
type WindowKey = AppKey | WebKey | FileKey | UtilityKey | string;

type WindowState = {
  id: WindowKey;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  minimized?: boolean;
  maximized?: boolean;
  restore?: { x: number; y: number; width: number; height: number } | null;
};

type FolderItem = {
  type: "app" | "web" | "file";
  label: string;
  target: AppKey | WebKey | FileKey;
};

type FolderData = {
  id: string;
  title: string;
  items: FolderItem[];
};

type Toast = { id: number; app: string; title: string; body: string; time: string; icon: IconName };
type ThemeMode = "dark" | "light";
type WallpaperMode = "aurora" | "graphite" | "ocean" | "xp" | "desert" | "cheetah" | "tiger" | "catalina" | "bigsur" | "monterey" | "ventura" | "sonoma";
type DisplayMode = "standard" | "zoomed";

type AccentMode = "blue" | "purple" | "pink" | "green";

const WALLPAPER_LIBRARY: Array<{
  id: WallpaperMode;
  label: string;
  section: "dynamic" | "classic";
  thumb?: string;
}> = [
  { id: "desert", label: "The Desert", section: "dynamic", thumb: "/wallpapers/desert-day.png" },
  { id: "catalina", label: "Catalina", section: "dynamic", thumb: "/wallpapers/catalina-day.jpg" },
  { id: "bigsur", label: "Big Sur", section: "dynamic", thumb: "/wallpapers/big-sur-light.jpg" },
  { id: "monterey", label: "Monterey", section: "dynamic", thumb: "/wallpapers/monterey-light.jpg" },
  { id: "ventura", label: "Ventura", section: "dynamic", thumb: "/wallpapers/ventura-light.jpg" },
  { id: "sonoma", label: "Sonoma", section: "dynamic", thumb: "/wallpapers/sonoma-light.jpg" },

  { id: "xp", label: "XP", section: "classic", thumb: "/wallpapers/xp-hill.png" },
  { id: "cheetah", label: "Cheetah & Puma", section: "classic", thumb: "/wallpapers/cheetah-puma.png" },
  { id: "tiger", label: "Tiger", section: "classic", thumb: "/wallpapers/tiger-aqua.png" }
];

const APP_META: Record<AppKey, { title: string; icon: IconName; color: string }> = {
  notes: { title: "Notes", icon: "notes", color: "linear-gradient(135deg,#ffe17b,#ffb15f)" },
  terminal: { title: "Terminal", icon: "terminal", color: "linear-gradient(135deg,#3a3f4f,#171a20)" },
  camera: { title: "Camera", icon: "camera", color: "linear-gradient(135deg,#cae8ff,#8abfff)" },
  settings: { title: "Settings", icon: "settings", color: "linear-gradient(135deg,#f1f1f7,#bec3d4)" },
  messages: { title: "Messages", icon: "messages", color: "linear-gradient(135deg,#87ffd6,#4bd29a)" },
  about: { title: "About", icon: "about", color: "linear-gradient(135deg,#efe6ff,#c0c5ff)" },
  pages: { title: "Pages", icon: "file", color: "linear-gradient(135deg,#fff7dc,#ffd986)" },
  stickies: { title: "Stickies", icon: "stickies", color: "linear-gradient(135deg,#fff3a0,#f2cf4f)" }
};

const WEB_META: Record<WebKey, { title: string; url: string; description: string; accent: string }> = {
  abtrip: {
    title: "abt.rip",
    url: "https://abt.rip",
    description: "This fake site window says abt.rip is a site about your masterys and what you are best at. The external link button opens the real address in a new tab.",
    accent: "linear-gradient(135deg,#d8e4ff,#a7b8ff)"
  },
  foolrip: {
    title: "fool.rip",
    url: "https://fool.rip",
    description: "This fake site window says fool.rip is your main landing page and branding site. The external link button opens the real address in a new tab.",
    accent: "linear-gradient(135deg,#ffd7ea,#ff9bc2)"
  },
  loogle: {
    title: "loogle",
    url: "https://loogle.lame",
    description: "A fake search homepage for lameOS with preset shortcuts.",
    accent: "linear-gradient(135deg,#d9edff,#9ac4ff)"
  },
  wiki: {
    title: "Wikipedia",
    url: "https://www.wikipedia.org",
    description: "A fake Wikipedia page card opened from loogle.",
    accent: "linear-gradient(135deg,#eef1f7,#d8dce8)"
  },
  youtube: {
    title: "YouTube",
    url: "https://www.youtube.com",
    description: "A fake YouTube page card opened from loogle.",
    accent: "linear-gradient(135deg,#ffd7d7,#ff9d9d)"
  },
  roblox: {
    title: "Roblox",
    url: "https://www.roblox.com",
    description: "A fake Roblox page card opened from loogle.",
    accent: "linear-gradient(135deg,#f2f2f2,#bfc5d2)"
  },
  discord: {
    title: "Discord",
    url: "https://discord.com",
    description: "A fake Discord page card opened from loogle.",
    accent: "linear-gradient(135deg,#d9deff,#9aa7ff)"
  }
};

const FILE_META: Record<FileKey, { title: string; initial: string; size: string }> = {
  "abt-info": {
    title: "info.txt",
    size: "2 KB",
    initial: "abt.rip\n\nthis site is about my masterys\n\n- UI and interaction design\n- branding ideas\n- layouts i actually like\n- demos that feel polished\n- projects i am strongest at"
  },
  "fool-info": {
    title: "info.txt",
    size: "2 KB",
    initial: "fool.rip\n\nthis site is my main front page concept\n\n- landing page direction\n- boot branding\n- logo usage\n- glass UI ideas\n- main visual identity page"
  },
  "notes-file": {
    title: "notes.txt",
    size: "1 KB",
    initial: "notes\n\nkeep the finder look clean\nmake settings feel more real\nmake every button do something"
  },
  "ideas-file": {
    title: "ideas.txt",
    size: "1 KB",
    initial: "ideas\n\n1. add more finder views\n2. add preview pane later\n3. fake downloads list"
  },
  "todo-file": {
    title: "todo.txt",
    size: "1 KB",
    initial: "todo\n\n- dock polish\n- settings polish\n- more fake site panels"
  },
  "portfolio-file": {
    title: "portfolio.txt",
    size: "2 KB",
    initial: "portfolio ideas\n\n- fool.rip\n- abt.rip\n- fake os demo\n- interactive settings"
  },
  "journal-file": {
    title: "journal.txt",
    size: "1 KB",
    initial: "journal\n\ni finally made the folders actual folders instead of bubbles"
  },
  "links-file": {
    title: "links.txt",
    size: "1 KB",
    initial: "links\n\nabt.rip\nfool.rip\nlocalhost demo\nsettings ideas"
  },
  "roadmap-file": {
    title: "roadmap.txt",
    size: "1 KB",
    initial: "roadmap\n\n- finish finder\n- improve browser window\n- add more realistic system pages"
  },
  "creator-file": {
    title: "creator.txt",
    size: "1 KB",
    initial: "creator\n\nfool made this and i hope u enjoy\n\ni kept adding stuff to make it feel more real and more fun to click around\n\nthanks for checking it out"
  },
  "log1-file": {
    title: "log1.txt",
    size: "2 KB",
    initial: "update log 1\n\n- finder style folders added\n- settings improved\n- pages and loogle added\n- camera capture added\n- wallpaper picker rebuilt\n- real mac wallpapers added"
  },
  "log2-file": {
    title: "log2.txt",
    size: "2 KB",
    initial: "update log 2\n\n- notification center widgets were improved\n- widgets can be dragged onto the desktop\n- help menu opens real text instead of doing nothing\n- custom wallpaper picker flow was cleaned up"
  },
  "log3-file": {
    title: "log3.txt",
    size: "2 KB",
    initial: "update log 3\n\n- xp bliss wallpaper was restored\n- desert wallpaper day and night were fixed again\n- top bar icon alignment got tightened\n- fake notifications were added over time"
  },
  "log4-file": {
    title: "log4.txt",
    size: "2 KB",
    initial: "update log 4\n\n- classic mac backgrounds were added\n- wallpaper settings were rebuilt to look more like macOS\n- add photo and select file both use the system picker\n- custom images can become the desktop background"
  },
  "log5-file": {
    title: "log5.txt",
    size: "2 KB",
    initial: "update log 5\n\n- v39 and later focused on wallpaper fixes, widget behavior, and notification polish\n- the liquid wallpaper was removed because it was unstable\n- the project title was cleaned up to lameOS | lame.rip\n- logs folder now has multiple update log files"
  },
  "changes-file": {
    title: "changes.txt",
    size: "1 KB",
    initial: "change ideas\n\n- improve menu bar\n- polish widgets\n- smooth out control center\n- add more wallpaper choices"
  },
  "commentary-file": {
    title: "commentary.txt",
    size: "1 KB",
    initial: "comments\n\nthis build keeps getting polished\nmore little details make the fake os feel nicer\nand there is still more to tweak"
  },
  "virus-file": {
    title: "fun.exe",
    size: "204 KB",
    initial: "fun.exe\n\nthis is a fake prank executable for the demo. opening it spawns a harmless fake virus effect that resets the fake desktop."
  }
};

const START_FOLDERS: FolderData[] = [
  {
    id: "folder-abt",
    title: "abt.rip",
    items: [
      { type: "file", label: "info.txt", target: "abt-info" },
      { type: "web", label: "abt.rip", target: "abtrip" }
    ]
  },
  {
    id: "folder-fool",
    title: "fool.rip",
    items: [
      { type: "file", label: "info.txt", target: "fool-info" },
      { type: "web", label: "fool.rip", target: "foolrip" }
    ]
  },
  {
    id: "folder-my-stuff",
    title: "my stuff",
    items: [
      { type: "file", label: "notes.txt", target: "notes-file" },
      { type: "file", label: "ideas.txt", target: "ideas-file" },
      { type: "file", label: "todo.txt", target: "todo-file" },
      { type: "file", label: "portfolio.txt", target: "portfolio-file" },
      { type: "app", label: "notes", target: "notes" },
      { type: "app", label: "messages", target: "messages" },
      { type: "app", label: "camera", target: "camera" },
      { type: "app", label: "settings", target: "settings" }
    ]
  },
  {
    id: "folder-projects",
    title: "projects",
    items: [
      { type: "file", label: "journal.txt", target: "journal-file" },
      { type: "file", label: "links.txt", target: "links-file" },
      { type: "file", label: "roadmap.txt", target: "roadmap-file" },
      { type: "app", label: "about", target: "about" },
      { type: "web", label: "loogle", target: "loogle" },
      { type: "file", label: "fun.exe", target: "virus-file" }
    ]
  },
  {
    id: "folder-by",
    title: "by",
    items: [
      { type: "file", label: "creator.txt", target: "creator-file" }
    ]
  },
  {
    id: "folder-logs",
    title: "logs",
    items: [
      { type: "file", label: "log1.txt", target: "log1-file" },
      { type: "file", label: "log2.txt", target: "log2-file" },
      { type: "file", label: "log3.txt", target: "log3-file" },
      { type: "file", label: "log4.txt", target: "log4-file" },
      { type: "file", label: "log5.txt", target: "log5-file" }
    ]
  },
  {
    id: "folder-comments",
    title: "comments",
    items: [
      { type: "file", label: "changes.txt", target: "changes-file" },
      { type: "file", label: "commentary.txt", target: "commentary-file" }
    ]
  }
];

const FOLDER_POSITIONS: Record<string, { x: number; y: number }> = {
  "folder-abt": { x: 26, y: 86 },
  "folder-fool": { x: 26, y: 186 },
  "folder-my-stuff": { x: 26, y: 286 },
  "folder-projects": { x: 26, y: 386 },
  "folder-by": { x: 140, y: 86 },
  "folder-logs": { x: 140, y: 186 },
  "folder-comments": { x: 140, y: 286 }
};

const SETTINGS_NAV: { id: string; label: string; icon: IconName }[] = [
  { id: "General", label: "General", icon: "general" },
  { id: "Accessibility", label: "Accessibility", icon: "accessibility" },
  { id: "Appearance", label: "Appearance", icon: "appearance" },
  { id: "Desktop & Dock", label: "Desktop & Dock", icon: "dock" },
  { id: "Displays", label: "Displays", icon: "display" },
  { id: "Wallpaper", label: "Wallpaper", icon: "wallpaper" },
  { id: "Notifications", label: "Notifications", icon: "notifications" },
  { id: "Sound", label: "Sound", icon: "sound" },
  { id: "Focus", label: "Focus", icon: "focus" },
  { id: "Privacy & Security", label: "Privacy & Security", icon: "privacy" }
];

export default function Desktop({ onRestart, onLock }: { onRestart: () => void; onLock: () => void }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [panel, setPanel] = useState<string | null>(null);
  const [clock, setClock] = useState("");
  const [filter, setFilter] = useState("none");
  const [notes, setNotes] = useState("welcome to lameOS\n\n- folders are actual folders now\n- settings has working controls\n- .txt files are editable");
  const [messages, setMessages] = useState<string[]>([
    "them: hey are you free later",
    "you: maybe after i finish this",
    "them: okay just keep me posted"
  ]);
  const [messageInput, setMessageInput] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [wifiConnected, setWifiConnected] = useState(true)
  const [batterySaver, setBatterySaver] = useState(false)
  const [fileContents, setFileContents] = useState<Record<FileKey, string>>(
    Object.fromEntries(Object.entries(FILE_META).map(([k, v]) => [k, v.initial])) as Record<FileKey, string>
  );
  const [folderPositions, setFolderPositions] = useState<Record<string, { x: number; y: number }>>(FOLDER_POSITIONS);
  const [trashItems, setTrashItems] = useState<{ name: string; kind: string }[]>([]);
  const [desktopMenu, setDesktopMenu] = useState<{ x: number; y: number } | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [boldText, setBoldText] = useState(false);
  const [increaseContrast, setIncreaseContrast] = useState(false);
  const trashDropRef = useRef<HTMLButtonElement | null>(null);
  const [folderMenu, setFolderMenu] = useState<{ folderId: string; x: number; y: number } | null>(null);
  const [customFileDocs, setCustomFileDocs] = useState<Record<string, { title: string; content: string; size: string; kind: "txt" | "pdf" }>>({});
  const [editingDesktopFolderId, setEditingDesktopFolderId] = useState<string | null>(null);
  const [editingDesktopFolderValue, setEditingDesktopFolderValue] = useState("");
  const [dynamicWallpaper, setDynamicWallpaper] = useState(true);
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState("");
  const [uploadedWallpaperName, setUploadedWallpaperName] = useState("Untitled design");
  const [pagesContent, setPagesContent] = useState(`A fake Pages document.

You can type here and use this like a simple PDF editor in the demo.`);
  const [quickLookDoc, setQuickLookDoc] = useState<{ title: string; content: string; kind: "txt" | "pdf" } | null>(null);
  const [showExtraWidget, setShowExtraWidget] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [desktopWidgets, setDesktopWidgets] = useState<Array<{ id: string; kind: "calendar" | "weather" | "clocks"; x: number; y: number }>>([]);
  const [notificationFeed, setNotificationFeed] = useState<Array<{ id: string; app: string; title: string; body: string; time: string }>>([]);
  const [fakeVirusPanes, setFakeVirusPanes] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [desktopExePos, setDesktopExePos] = useState({ x: 140, y: 386 });
  const [desktopExeVisible, setDesktopExeVisible] = useState(true);
  const [desktopFiles, setDesktopFiles] = useState<Array<{ id: string; label: string; target: string; kind: "txt" | "pdf"; x: number; y: number }>>([]);
  const [trashHoverActive, setTrashHoverActive] = useState(false);
  const [desktopItemMenu, setDesktopItemMenu] = useState<null | { kind: "file" | "exe"; id: string; x: number; y: number }>(null);
  const [stickyMenu, setStickyMenu] = useState<null | { id: string; x: number; y: number }>(null);
  const [draggingFolderId, setDraggingFolderId] = useState<string | null>(null);
  const [draggingDesktopFileId, setDraggingDesktopFileId] = useState<string | null>(null);
  const [draggingDesktopExe, setDraggingDesktopExe] = useState(false);
  const [draggingStickyId, setDraggingStickyId] = useState<string | null>(null);
  const [stickyNotes, setStickyNotes] = useState<Array<{ id: string; x: number; y: number; text: string; color: "yellow" | "pink" | "blue" | "green" | "purple" }>>([
    {
      id: "sticky-welcome",
      x: 320,
      y: 118,
      color: "yellow",
      text: "hello im fool, creator of the app\n\nthanks for exploring one of my projects. click around, open folders, test the fake apps, and just mess with stuff."
    }
  ]);

  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const [wallpaperMode, setWallpaperMode] = useState<WallpaperMode>("aurora");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("standard");
  const [accentMode, setAccentMode] = useState<AccentMode>("blue");
  const [dockMagnify, setDockMagnify] = useState(true);
  const [dockSize, setDockSize] = useState(64);
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notificationPreview, setNotificationPreview] = useState("Always");
  const [reduceTransparency, setReduceTransparency] = useState(false);
  const [nightShift, setNightShift] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [micAccess, setMicAccess] = useState(true);
  const [cameraAccess, setCameraAccess] = useState(true);
  const [locationAccess, setLocationAccess] = useState(false);
  const [brightness, setBrightness] = useState(86);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [airdropEnabledQuick, setAirdropEnabledQuick] = useState(true);

  const [activeSettingsSection, setActiveSettingsSection] = useState("General");
  const [settingsDetailTitle, setSettingsDetailTitle] = useState("General");

  const [folders, setFolders] = useState<FolderData[]>(START_FOLDERS);
  const downloadsItems: FolderItem[] = [
    { type: "file", label: "info.txt", target: "abt-info" },
    { type: "file", label: "info.txt", target: "fool-info" },
    { type: "file", label: "notes.txt", target: "notes-file" },
    { type: "file", label: "ideas.txt", target: "ideas-file" },
    { type: "file", label: "todo.txt", target: "todo-file" },
    { type: "web", label: "abt.rip", target: "abtrip" },
    { type: "web", label: "fool.rip", target: "foolrip" },
    { type: "web", label: "loogle", target: "loogle" },
      { type: "file", label: "fun.exe", target: "virus-file" }
  ];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraReady, setCameraReady] = useState(false);

  const maxZ = useMemo(() => windows.reduce((m, w) => Math.max(m, w.z), 0), [windows]);
  const activeWindow = useMemo(() => {
    const visible = windows.filter((w) => !w.minimized);
    return visible.sort((a, b) => a.z - b.z).at(-1) ?? null;
  }, [windows]);

  const currentWallpaperImage = useMemo(() => {
    if (customWallpaperUrl) return customWallpaperUrl;
    if (wallpaperMode === "xp") return "/wallpapers/xp-hill.png";
    if (wallpaperMode === "desert") return (themeMode === "dark" || nightShift) ? "/wallpapers/desert-night.png" : "/wallpapers/desert-day.png";
    if (wallpaperMode === "catalina") return (themeMode === "dark" || nightShift) ? "/wallpapers/catalina-night.jpg" : "/wallpapers/catalina-day.jpg";
    if (wallpaperMode === "bigsur") return (themeMode === "dark" || nightShift) ? "/wallpapers/big-sur-dark.jpg" : "/wallpapers/big-sur-light.jpg";
    if (wallpaperMode === "monterey") return (themeMode === "dark" || nightShift) ? "/wallpapers/monterey-dark.jpg" : "/wallpapers/monterey-light.jpg";
    if (wallpaperMode === "ventura") return (themeMode === "dark" || nightShift) ? "/wallpapers/ventura-dark.jpg" : "/wallpapers/ventura-light.jpg";
    if (wallpaperMode === "sonoma") return (themeMode === "dark" || nightShift) ? "/wallpapers/sonoma-dark.jpg" : "/wallpapers/sonoma-light.jpg";
    if (wallpaperMode === "cheetah") return "/wallpapers/cheetah-puma.png";
    if (wallpaperMode === "tiger") return "/wallpapers/tiger-aqua.png";
    return "";
  }, [customWallpaperUrl, wallpaperMode, themeMode, nightShift]);

  const getActiveAppName = () => {
    if (!activeWindow) return "Finder";
    const id = String(activeWindow.id);
    if (id === "settings") return "Settings";
    if (id === "pages") return "Pages";
    if (id === "loogle") return "loogle";
    if (id === "wiki") return "Wikipedia";
    if (id === "youtube") return "YouTube";
    if (id === "roblox") return "Roblox";
    if (id === "discord") return "Discord";
    if (id === "camera") return "Camera";
    if (id === "notes") return "Notes";
    if (id === "terminal") return "Terminal";
    if (id === "messages") return "Messages";
    if (id === "about") return "About";
    if (id === "stickies") return "Stickies";
    if (id === "trash-window" || id === "folder-downloads" || id.startsWith("folder-")) return "Finder";
    const title = customFileDocs[id]?.title ?? ((FILE_META as any)[id]?.title || "");
    if (title.endsWith(".pdf")) return "Pages";
    if (title.endsWith(".txt")) return "TextEdit";
    return activeWindow.title || "Finder";
  };

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!dynamicWallpaper) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      setMouseOffset({ x, y });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [dynamicWallpaper]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    navigator.mediaDevices?.getUserMedia?.({ video: true, audio: false }).then((s) => {
      stream = s;
      if (videoRef.current) videoRef.current.srcObject = s;
      setCameraReady(true);
    }).catch(() => setCameraReady(false));
    return () => { stream?.getTracks().forEach((t) => t.stop()); };
  }, []);

  useEffect(() => {
    const close = () => { setPanel(null); setDesktopMenu(null); setFolderMenu(null); setDesktopItemMenu(null); setStickyMenu(null); };
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  const rootStyle = {
    ["--dock-size" as any]: `${dockSize}px`,
    ["--ui-font-size" as any]: displayMode === "zoomed" ? "17px" : "16px",
    ["--accent-color" as any]:
      accentMode === "blue" ? "#2f6fff" :
      accentMode === "purple" ? "#8a5dff" :
      accentMode === "pink" ? "#ff5e98" : "#30b36c",
    ["filter-brightness" as any]: `${brightness}%`,
    ["--mouse-x" as any]: `${mouseOffset.x}px`,
    ["--mouse-y" as any]: `${mouseOffset.y}px`
  } as CSSProperties;


  const isOverTrash = (clientX: number, clientY: number) => {
    const rect = trashDropRef.current?.getBoundingClientRect();
    return rect
      ? clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
      : false;
  };

  const addFileToDesktop = (item: FolderItem) => {
    if (item.type !== "file") return;
    const target = String(item.target);
    const doc = getFileDoc(target);
    const kind: "txt" | "pdf" = item.label.endsWith(".pdf") || doc?.kind === "pdf" ? "pdf" : "txt";
    setDesktopFiles((prev) => {
      if (prev.some((file) => file.target === target)) return prev;
      return [...prev, {
        id: `desktop-${target}`,
        label: item.label,
        target,
        kind,
        x: 260 + prev.length * 28,
        y: 120 + prev.length * 18
      }];
    });
    pushToast({ app: "Finder", title: `${item.label} added to desktop`, body: "The file is now on the home screen.", icon: "folder" });
  };

  const beginDesktopFileDrag = (fileId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDraggingDesktopFileId(fileId);
    const current = desktopFiles.find((file) => file.id === fileId);
    if (!current) return;
    const startX = event.clientX;
    const startY = event.clientY;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    let dragging = false;

    const move = (ev: MouseEvent) => {
      if (!dragging && Math.abs(ev.clientX - startX) < 5 && Math.abs(ev.clientY - startY) < 5) return;
      dragging = true;
      setTrashHoverActive(isOverTrash(ev.clientX, ev.clientY));
      setDesktopFiles((prev) => prev.map((file) => file.id === fileId ? {
        ...file,
        x: Math.max(16, Math.min(ev.clientX - dx, window.innerWidth - 120)),
        y: Math.max(72, Math.min(ev.clientY - dy, window.innerHeight - 140))
      } : file));
    };

    const up = (ev: MouseEvent) => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      if (!dragging) {
        setTrashHoverActive(false);
        setDraggingDesktopFileId(null);
        return;
      }
      const droppedInTrash = isOverTrash(ev.clientX, ev.clientY);
      setTrashHoverActive(false);
      setDraggingFolderId(null);
      setDraggingDesktopFileId(null);
      if (droppedInTrash) {
        setDesktopFiles((prev) => {
          const hit = prev.find((file) => file.id === fileId);
          if (hit) {
            setTrashItems((items) => [...items, { name: hit.label, kind: hit.kind === "pdf" ? "PDF document" : "TXT file" }]);
            pushToast(`${hit.label} moved to Trash`);
          }
          return prev.filter((file) => file.id !== fileId);
        });
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const beginFolderDrag = (folderId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const origin = folderPositions[folderId] ?? FOLDER_POSITIONS[folderId] ?? { x: 24, y: 80 };
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    let lastX = origin.x;
    let lastY = origin.y;

    const move = (ev: MouseEvent) => {
      lastX = Math.max(12, Math.min(ev.clientX - dx, window.innerWidth - 112));
      lastY = Math.max(54, Math.min(ev.clientY - dy, window.innerHeight - 120));
      setTrashHoverActive(isOverTrash(ev.clientX, ev.clientY));
      setFolderPositions((prev) => ({ ...prev, [folderId]: { x: lastX, y: lastY } }));
    };

    const up = (ev: MouseEvent) => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      const droppedInTrash = isOverTrash(ev.clientX, ev.clientY);
      setTrashHoverActive(false);

      if (droppedInTrash) {
        setFolders((prev) => {
          const hit = prev.find((f) => f.id === folderId);
          if (hit) {
            setTrashItems((items) => [...items, { name: hit.title, kind: "Folder" }]);
            pushToast(`${hit.title} moved to Trash`);
          }
          return prev.filter((f) => f.id !== folderId);
        });
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const pushToast = (input: string | { app: string; title: string; body?: string; icon?: IconName }) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const now = new Date();
    const toast =
      typeof input === "string"
        ? { id, app: "lameOS", title: input, body: "", time: now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), icon: "general" as IconName }
        : { id, app: input.app, title: input.title, body: input.body ?? "", time: now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), icon: input.icon ?? "notifications" };
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4200);
  };

  useEffect(() => {
    if (!notificationsEnabled) return;
    const samples = [
      { app: "Messages", title: "You have a new message", body: "Open Messages to read it.", icon: "messages" as IconName },
      { app: "Notes", title: "Pinned note updated", body: "remember to check the wallpaper picker", icon: "notes" as IconName },
      { app: "Camera", title: "Last capture saved", body: "your screenshot was saved to Downloads", icon: "camera" as IconName }
    ];
    const timer = window.setInterval(() => {
      const item = samples[Math.floor(Math.random() * samples.length)];
      const now = new Date();
      const note = {
        id: `${Date.now()}-${Math.random()}`,
        app: item.app,
        title: item.title,
        body: item.body,
        time: now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      };
      setNotificationFeed((prev) => [note, ...prev].slice(0, 8));
      pushToast({ app: item.app, title: item.title, body: item.body, icon: item.icon });
    }, 24000);
    return () => window.clearInterval(timer);
  }, [notificationsEnabled]);

  const getNextZ = (list: WindowState[]) => Math.max(20, ...list.map((w) => w.z)) + 1;
  const getFolderById = (id: string) => folders.find((f) => f.id === id);

  const clampMenuPosition = (x: number, y: number, width = 300, height = 460) => ({
    x: Math.max(10, Math.min(x, window.innerWidth - width - 10)),
    y: Math.max(48, Math.min(y, window.innerHeight - height - 10))
  });

  const getWindowMeta = (id: WindowKey) => {
    if ((APP_META as any)[id]) {
      return {
        title: APP_META[id as AppKey].title,
        width: id === "camera" ? 520 : id === "settings" ? 1080 : id === "messages" ? 500 : id === "pages" ? 760 : id === "stickies" ? 440 : 430,
        height: id === "camera" ? 430 : id === "settings" ? 720 : id === "messages" ? 500 : id === "pages" ? 560 : id === "stickies" ? 300 : 340
      };
    }
    if ((WEB_META as any)[id]) return { title: WEB_META[id as WebKey].title, width: 580, height: 420 };
    if (customFileDocs[id as string]) return { title: customFileDocs[id as string].title, width: customFileDocs[id as string].kind === "pdf" ? 760 : 460, height: customFileDocs[id as string].kind === "pdf" ? 560 : 360 };
    if ((FILE_META as any)[id]) return { title: FILE_META[id as FileKey].title, width: FILE_META[id as FileKey].title.endsWith(".pdf") ? 760 : 460, height: FILE_META[id as FileKey].title.endsWith(".pdf") ? 560 : 360 };
    if (id === "folder-downloads") return { title: "Downloads", width: 1180, height: 680 };
    if (id === "trash-window") return { title: "Trash", width: 520, height: 360 };
    const folder = getFolderById(id as string);
    if (folder) return { title: folder.title, width: 1180, height: 680 };
    return { title: String(id), width: 420, height: 320 };
  };

  const openWindow = (id: WindowKey) => {
    const doc = getFileDoc(String(id));
    if (String(id) === "virus-file" || doc?.title.endsWith(".exe")) {
      launchFakeVirus();
      return;
    }
    setWindows((prev) => {
      const z = getNextZ(prev);
      const found = prev.find((w) => w.id === id);
      if (found) return prev.map((w) => (w.id === id ? { ...w, minimized: false, z } : w));
      const meta = getWindowMeta(id);
      return [...prev, { id, title: meta.title, x: 150 + prev.length * 20, y: 84 + prev.length * 18, width: meta.width, height: meta.height, z }];
    });
  };

  const focusWindow = (id: WindowKey) => {
    setWindows((prev) => {
      const z = getNextZ(prev);
      return prev.map((w) => (w.id === id ? { ...w, z, minimized: false } : w));
    });
  };

  const closeWindow = (id: WindowKey) => setWindows((prev) => prev.filter((w) => w.id !== id));
  const minimizeWindow = (id: WindowKey) => setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  const toggleMaximizeWindow = (id: WindowKey) => {
    setWindows((prev) => {
      const z = getNextZ(prev);
      return prev.map((w) => {
        if (w.id !== id) return w;
        if (w.maximized && w.restore) return { ...w, ...w.restore, restore: null, maximized: false, z };
        return {
          ...w,
          restore: { x: w.x, y: w.y, width: w.width, height: w.height },
          x: 16,
          y: 58,
          width: window.innerWidth - 32,
          height: window.innerHeight - 120,
          maximized: true,
          z
        };
      });
    });
  };

  const moveWindow = (id: WindowKey, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => {
      if (w.id !== id || w.maximized) return w;
      const maxX = Math.max(20, window.innerWidth - w.width - 20);
      const maxY = Math.max(56, window.innerHeight - w.height - 90);
      return { ...w, x: Math.min(Math.max(20, x), maxX), y: Math.min(Math.max(56, y), maxY) };
    }));
  };

  const resizeWindow = (id: WindowKey, nextX: number, nextY: number, nextWidth: number, nextHeight: number) => {
    setWindows((prev) => prev.map((w) => {
      if (w.id !== id || w.maximized) return w;
      const minWidth = 360;
      const minHeight = 240;
      const width = Math.max(minWidth, Math.min(nextWidth, window.innerWidth - 20));
      const height = Math.max(minHeight, Math.min(nextHeight, window.innerHeight - 70));
      const x = Math.min(Math.max(8, nextX), window.innerWidth - width - 8);
      const y = Math.min(Math.max(42, nextY), window.innerHeight - height - 8);
      return { ...w, x, y, width, height };
    }));
  };

  const addMessage = (text: string) => {
    setMessages((prev) => [...prev, text]);
    openWindow("messages");
  };

  const openFolderItem = (item: FolderItem, mode: "internal" | "external" = "internal") => {
    if (item.type === "web") {
      if (item.target === "abtrip" || item.target === "foolrip") {
        window.location.href = WEB_META[item.target as WebKey].url;
        return;
      }
      if (mode === "external") {
        openWindow(item.target);
        return;
      }
    }
    openWindow(item.target);
  };

  const getFileDoc = (id: string) => {
    if (customFileDocs[id]) return customFileDocs[id];
    const builtin = (FILE_META as any)[id];
    if (!builtin) return null;
    return {
      title: builtin.title,
      content: fileContents[id as FileKey],
      size: builtin.size,
      kind: builtin.title.endsWith(".pdf") ? "pdf" : "txt"
    } as { title: string; content: string; size: string; kind: "txt" | "pdf" };
  };

  const addItemToFolder = (folderId: string, item: FolderItem) => {
    setFolders((prev) => prev.map((folder) => folder.id === folderId ? { ...folder, items: [...folder.items, item] } : folder));
  };

  const createTextFileInFolder = (folderId: string) => {
    const id = `user-txt-${Date.now()}`;
    const count = (folders.find((f) => f.id === folderId)?.items.filter((i) => i.type === "file" && i.label.endsWith(".txt")).length ?? 0) + 1;
    const title = `untitled ${count}.txt`;
    setCustomFileDocs((prev) => ({ ...prev, [id]: { title, content: `${title}

new text file in ${getFolderById(folderId)?.title ?? "folder"}`, size: "1 KB", kind: "txt" } }));
    addItemToFolder(folderId, { type: "file", label: title, target: id as FileKey });
  };

  const createPdfInFolder = (folderId: string) => {
    const id = `user-pdf-${Date.now()}`;
    const count = (folders.find((f) => f.id === folderId)?.items.filter((i) => i.type === "file" && i.label.endsWith(".pdf")).length ?? 0) + 1;
    const title = `untitled ${count}.pdf`;
    setCustomFileDocs((prev) => ({ ...prev, [id]: { title, content: `${title}

This is a fake PDF document you can edit in Pages.`, size: "14 KB", kind: "pdf" } }));
    addItemToFolder(folderId, { type: "file", label: title, target: id as FileKey });
  };

  const startDesktopFolderRename = (folderId: string) => {
    const current = getFolderById(folderId);
    if (!current) return;
    setEditingDesktopFolderId(folderId);
    setEditingDesktopFolderValue(current.title);
  };

  const commitDesktopFolderRename = () => {
    if (!editingDesktopFolderId) return;
    const next = editingDesktopFolderValue.trim();
    if (next) {
      setFolders((prev) => prev.map((folder) => folder.id === editingDesktopFolderId ? { ...folder, title: next } : folder));
    }
    setEditingDesktopFolderId(null);
    setEditingDesktopFolderValue("");
  };

  const renameFolderItem = (folderId: string, target: string, nextLabel: string) => {
    const trimmed = nextLabel.trim();
    if (!trimmed) return;
    setFolders((prev) => prev.map((folder) => {
      if (folder.id !== folderId) return folder;
      return {
        ...folder,
        items: folder.items.map((item) => String(item.target) === target ? { ...item, label: trimmed } : item)
      };
    }));
    if (customFileDocs[target]) {
      setCustomFileDocs((prev) => ({ ...prev, [target]: { ...prev[target], title: trimmed } }));
    }
  };

  const moveFolderItemToTrash = (folderId: string, target: string) => {
    let movedLabel = "";
    let movedKind = "File";
    setFolders((prev) => prev.map((folder) => {
      if (folder.id !== folderId) return folder;
      const hit = folder.items.find((item) => String(item.target) === target);
      if (hit) {
        movedLabel = hit.label;
        movedKind = hit.type === "web" ? "Internet location" : hit.type === "app" ? "Application" : (hit.label.endsWith(".pdf") ? "PDF document" : "TXT file");
      }
      return { ...folder, items: folder.items.filter((item) => String(item.target) !== target) };
    }));
    if (movedLabel) {
      setTrashItems((prev) => [...prev, { name: movedLabel, kind: movedKind }]);
      pushToast(`${movedLabel} moved to Trash`);
    }
  };

  const duplicateFolder = (folderId: string) => {
    const original = getFolderById(folderId);
    if (!original) return;
    const newId = `folder-copy-${Date.now()}`;
    setFolders((prev) => [...prev, { ...original, id: newId, title: `${original.title} copy` }]);
    const pos = folderPositions[folderId] ?? FOLDER_POSITIONS[folderId] ?? { x: 26, y: 86 };
    setFolderPositions((prev) => ({ ...prev, [newId]: { x: pos.x + 96, y: pos.y + 24 } }));
  };

  const moveFolderToTrash = (folderId: string) => {
    const hit = getFolderById(folderId);
    if (!hit) return;
    setTrashItems((items) => [...items, { name: hit.title, kind: "Folder" }]);
    setFolders((prev) => prev.filter((f) => f.id !== folderId));
    pushToast(`${hit.title} moved to Trash`);
  };

  const quickLookFolder = (folderId: string) => {
    const folder = getFolderById(folderId);
    if (!folder) return;
    setQuickLookDoc({
      title: folder.title,
      content: folder.items.length
        ? `Folder preview\n\n${folder.items.map((item) => `• ${item.label}`).join("\n")}`
        : "This folder is empty.",
      kind: "txt"
    });
  };


  const createFolder = () => {
    const id = `folder-user-${Date.now()}`;
    const count = folders.filter((f) => f.title.startsWith("untitled folder")).length + 1;
    const title = count === 1 ? "untitled folder" : `untitled folder ${count}`;
    setFolders((prev) => [...prev, { id, title, items: [] }]);
    setFolderPositions((prev) => ({ ...prev, [id]: { x: 180 + (count % 4) * 96, y: 88 + count * 18 } }));
    setEditingDesktopFolderId(id);
    setEditingDesktopFolderValue(title);
  };

  const cleanUpFolders = () => {
    const sorted = [...folders].sort((a, b) => a.title.localeCompare(b.title));
    const next: Record<string, { x: number; y: number }> = {};
    sorted.forEach((folder, index) => {
      next[folder.id] = { x: 26, y: 86 + index * 100 };
    });
    setFolderPositions((prev) => ({ ...prev, ...next }));
  };

  const importFromIPhone = () => {
    setTrashItems((prev) => prev);
    pushToast("Imported 1 fake screenshot from iPhone");
    setFolders((prev) => prev.map((folder) => folder.id === "folder-projects" ? { ...folder, items: [...folder.items, { type: "file", label: "iphone import.txt", target: "journal-file" }] } : folder));
  };

  const sendMessage = () => {
    const value = messageInput.trim();
    if (!value) return;
    setMessages((prev) => [...prev, `you: ${value}`]);
    setMessageInput("");
    const replies = [
      "okay i got you",
      "bet i will check it in a bit",
      "sounds good to me",
      "alright just keep me posted",
      "i hear you"
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    window.setTimeout(() => {
      setMessages((prev) => [...prev, `them: ${reply}`]);
    }, 900);
  };

  const quickLookItem = (item: FolderItem) => {
    if (item.type === "file") {
      const doc = getFileDoc(String(item.target));
      if (doc) setQuickLookDoc(doc);
      return;
    }
    if (item.type === "web") {
      setQuickLookDoc({
        title: item.label,
        content: `Preview for ${item.label}\n\nOpen to visit the site.`,
        kind: "txt"
      });
      return;
    }
    setQuickLookDoc({
      title: item.label,
      content: `${item.label} application`,
      kind: "txt"
    });
  };

  const captureCameraPhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.filter = filter;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `lameOS-camera-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const handleWallpaperUpload = (file: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomWallpaperUrl(url);
    setUploadedWallpaperName(file.name);
  };

  const addDesktopWidget = () => {
    setShowExtraWidget(true);
    setDesktopWidgets((prev) => [...prev, { id: `widget-${Date.now()}`, kind: "weather", x: 260 + prev.length * 28, y: 150 + prev.length * 22 }]);
  };

  const addDesktopWidgetAt = (kind: "calendar" | "weather" | "clocks", x: number, y: number) => {
    const snap = (value: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(value / 20) * 20));
    setDesktopWidgets((prev) => [...prev, { id: `widget-${Date.now()}-${Math.random()}`, kind, x: snap(x, 16, window.innerWidth - 210), y: snap(y, 72, window.innerHeight - 210) }]);
  };

  const beginDesktopWidgetDrag = (widgetId: string, event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const current = desktopWidgets.find((widget) => widget.id === widgetId);
    if (!current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;

    const move = (ev: MouseEvent) => {
      const nextX = Math.max(16, Math.min(ev.clientX - dx, window.innerWidth - 210));
      const nextY = Math.max(72, Math.min(ev.clientY - dy, window.innerHeight - 210));
      setDesktopWidgets((prev) => prev.map((widget) => widget.id === widgetId ? { ...widget, x: nextX, y: nextY } : widget));
    };

    const up = (ev: MouseEvent) => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      const snap = (value: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(value / 20) * 20));
      const nextX = snap(ev.clientX - dx, 16, window.innerWidth - 210);
      const nextY = snap(ev.clientY - dy, 72, window.innerHeight - 210);
      setDesktopWidgets((prev) => prev.map((widget) => widget.id === widgetId ? { ...widget, x: nextX, y: nextY } : widget));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const beginDesktopExeDrag = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDraggingDesktopExe(true);
    const startX = event.clientX;
    const startY = event.clientY;
    const dx = event.clientX - desktopExePos.x;
    const dy = event.clientY - desktopExePos.y;
    let dragging = false;

    const move = (ev: MouseEvent) => {
      if (!dragging && Math.abs(ev.clientX - startX) < 5 && Math.abs(ev.clientY - startY) < 5) return;
      dragging = true;
      setTrashHoverActive(isOverTrash(ev.clientX, ev.clientY));
      setDesktopExePos({
        x: Math.max(16, Math.min(ev.clientX - dx, window.innerWidth - 120)),
        y: Math.max(72, Math.min(ev.clientY - dy, window.innerHeight - 140))
      });
    };

    const up = (ev: MouseEvent) => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      if (!dragging) {
        setTrashHoverActive(false);
        setDraggingDesktopExe(false);
        return;
      }
      const droppedInTrash = isOverTrash(ev.clientX, ev.clientY);
      setTrashHoverActive(false);
      setDraggingDesktopExe(false);
      if (droppedInTrash) {
        setDesktopExeVisible(false);
        setTrashItems((items) => [...items, { name: "fun.exe", kind: "Application" }]);
        pushToast("fun.exe moved to Trash");
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const beginStickyDrag = (noteId: string, event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDraggingStickyId(noteId);
    const current = stickyNotes.find((note) => note.id === noteId);
    if (!current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;

    const move = (ev: MouseEvent) => {
      setStickyNotes((prev) => prev.map((note) => note.id === noteId ? {
        ...note,
        x: Math.max(16, Math.min(ev.clientX - dx, window.innerWidth - 270)),
        y: Math.max(72, Math.min(ev.clientY - dy, window.innerHeight - 260))
      } : note));
    };

    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      setDraggingStickyId(null);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const createStickyNote = () => {
    setStickyNotes((prev) => [
      ...prev,
      {
        id: `sticky-${Date.now()}`,
        x: 90 + prev.length * 24,
        y: 110 + prev.length * 24,
        color: "yellow",
        text: "new sticky note"
      }
    ]);
    pushToast({ app: "Stickies", title: "New sticky created", body: "A new sticky note was added to the desktop.", icon: "stickies" });
  };

  const beginVirusPaneDrag = (paneId: number, event: React.MouseEvent<HTMLDivElement>) => {
    const tag = (event.target as HTMLElement).tagName.toLowerCase();
    if (tag === "button") return;
    event.preventDefault();
    event.stopPropagation();
    const current = fakeVirusPanes.find((pane) => pane.id === paneId);
    if (!current) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;

    const move = (ev: MouseEvent) => {
      setFakeVirusPanes((prev) => prev.map((pane) => pane.id === paneId ? {
        ...pane,
        x: Math.max(12, Math.min(ev.clientX - dx, window.innerWidth - 590)),
        y: Math.max(56, Math.min(ev.clientY - dy, window.innerHeight - 360))
      } : pane));
    };

    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

const launchFakeVirus = () => {
  const stack = (count: number, baseX: number, baseY: number, xStep: number, yStep: number) =>
    Array.from({ length: count }, (_, index) => ({
      id: Date.now() + Math.floor(Math.random() * 100000) + index,
      x: baseX + index * xStep,
      y: baseY + index * yStep
    }));

  setFakeVirusPanes((prev) => [
    ...prev,
    ...stack(4, Math.max(40, window.innerWidth - 700), 120, 18, 14)
  ]);

  pushToast({
    app: "fun.exe",
    title: "ERROR",
    body: "Account device locked. Please reset immediately to continue.",
    icon: "notifications"
  });
};

const multiplyVirusPanes = (paneId: number, x: number, y: number) => {
  const wave = Array.from({ length: 5 }, (_, index) => ({
    id: Date.now() + Math.floor(Math.random() * 100000) + index,
    x: Math.max(24, Math.min(window.innerWidth - 620, x + (index % 2 === 0 ? 22 * (index + 1) : -20 * (index + 1)))),
    y: Math.max(76, Math.min(window.innerHeight - 420, y + 18 * (index + 1)))
  }));

  setFakeVirusPanes((prev) => [
    ...prev.filter((pane) => pane.id !== paneId),
    ...wave
  ]);

  pushToast({
    app: "fun.exe",
    title: "ERROR",
    body: "Account device locked. Please reset! More compatibility alerts were found.",
    icon: "notifications"
  });
};

  const foolMenu = [
    { label: "About lameOS", action: () => openWindow("about") },
    { label: "System Settings…", action: () => openWindow("settings") },
    { label: "Recent Items", action: () => pushToast("Recent items opened") },
    { label: "Sleep", action: () => pushToast("fake sleep mode") },
    { label: "Restart…", action: onRestart },
    { label: "Shut Down…", action: () => pushToast("fake shut down") },
    { label: "Lock Screen", action: onLock }
  ];

  const menus = [
    {
      name: "File",
      items: [
        { label: "Open abt.rip Folder", action: () => openWindow("folder-abt") },
        { label: "Open fool.rip Folder", action: () => openWindow("folder-fool") },
        { label: "Open my stuff", action: () => openWindow("folder-my-stuff") }
      ]
    },
    {
      name: "View",
      items: [
        { label: "Open Notes", action: () => openWindow("notes") },
        { label: "Open Terminal", action: () => openWindow("terminal") },
        { label: "Open Camera", action: () => openWindow("camera") },
        { label: "Open Pages", action: () => openWindow("pages") },
        { label: "Open Stickies", action: () => openWindow("stickies") }
      ]
    },
    {
      name: "Go",
      items: [
        { label: "Projects", action: () => openWindow("folder-projects") },
        { label: "System Settings", action: () => openWindow("settings") },
        { label: "About", action: () => openWindow("about") }
      ]
    },
    {
      name: "Help",
      items: [
        { label: "What works", action: () => setQuickLookDoc({ title: "what works.txt", content: "what works\n\n- finder folders open\n- wallpaper picker changes the desktop\n- notes, pages, messages, terminal, camera, and settings all open\n- custom wallpapers apply through the file picker\n- widgets can be added and dragged from notification center to desktop", kind: "txt" }) },
        { label: "Demo tip", action: () => setQuickLookDoc({ title: "demo tip.txt", content: "demo tip\n\n- right click the desktop\n- try the wallpaper panel\n- double click folders to open them\n- drag widgets out from notification center", kind: "txt" }) }
      ]
    }
  ];

  const wifiMenu = [
    { label: wifiConnected ? "Connected: lame5G" : "Wi‑Fi Off", action: () => pushToast(wifiConnected ? "Connected to lame5G" : "Wi‑Fi is off") },
    { label: wifiConnected ? "Turn Wi‑Fi Off" : "Turn Wi‑Fi On", action: () => { setWifiConnected((v) => !v); pushToast(`Wi‑Fi ${wifiConnected ? "off" : "on"}`); } },
    { label: "Open Settings", action: () => openWindow("settings") }
  ];

  const batteryMenu = [
    { label: "Battery: 72%", action: () => pushToast("Battery at 72 percent") },
    { label: batterySaver ? "Disable Battery Saver" : "Enable Battery Saver", action: () => { setBatterySaver((v) => !v); pushToast(`Battery saver ${batterySaver ? "off" : "on"}`); } },
    { label: "Time Remaining: 5h 12m", action: () => pushToast("Estimated 5 hours 12 minutes left") }
  ];

  return (
    <motion.div
      key="desktop"
      className={`desktop-root theme-${themeMode} wallpaper-${wallpaperMode} ${reduceTransparency ? "reduced-transparency" : ""} ${focusMode ? "focus-active" : ""} ${boldText ? "bold-text" : ""} ${increaseContrast ? "high-contrast" : ""} ${reduceMotion ? "reduce-motion" : ""}`}
      initial={{ opacity: 0, scale: 1.01, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.7 }}
      style={rootStyle}
      onContextMenu={(e) => { e.preventDefault(); const pos = clampMenuPosition(e.clientX, e.clientY, 260, 280); setDesktopMenu(pos); setPanel(null); }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const kind = e.dataTransfer.getData("text/widget-kind") as "calendar" | "weather" | "clocks" | "";
        if (!kind) return;
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        addDesktopWidgetAt(kind, e.clientX - rect.left - 90, e.clientY - rect.top - 40);
      }}
    >
      <div className="wallpaper-gradient" />
      <div className="wallpaper-image" style={{ backgroundImage: currentWallpaperImage ? `url(${currentWallpaperImage})` : undefined, opacity: currentWallpaperImage ? 1 : 0 }} />
      <div className="wallpaper-noise" />
      <div className="wallpaper-orb wallpaper-orb-a" />
      <div className="wallpaper-orb wallpaper-orb-b" />

      <MenuBar foolMenu={foolMenu} menus={menus} wifiMenu={wifiMenu} batteryMenu={batteryMenu} panel={panel} setPanel={setPanel} clock={clock} appName={getActiveAppName()} onOpenLoogle={() => openWindow("loogle")} />

      <div className="desktop-widgets">
        {desktopWidgets.map((widget) => (
          <div
            key={widget.id}
            className={`desktop-widget-card ${widget.kind}`}
            style={{ left: widget.x, top: widget.y }}
            onMouseDown={(e) => beginDesktopWidgetDrag(widget.id, e)}
            title="Drag to move"
          >
            {widget.kind === "calendar" ? (
              <>
                <div className="desktop-widget-title">WEDNESDAY</div>
                <div className="desktop-widget-big">15</div>
                <div className="desktop-widget-chip">Tax Day</div>
              </>
            ) : widget.kind === "weather" ? (
              <>
                <div className="desktop-widget-title">London</div>
                <div className="desktop-widget-big">58°</div>
                <div className="desktop-widget-body">Mostly Cloudy · H:58° L:47°</div>
              </>
            ) : (
              <>
                <div className="desktop-widget-title">World Clocks</div>
                <div className="desktop-widget-body">Cupertino\nTokyo\nSydney</div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="sticky-notes-layer">
        {stickyNotes.map((note) => (
          <div
            key={note.id}
            className={`sticky-note-card ${note.color}`}
            style={{ left: note.x, top: note.y, zIndex: draggingStickyId === note.id ? 140 : 13 }}
            onMouseDown={(e) => beginStickyDrag(note.id, e)}
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const pos = clampMenuPosition(e.clientX, e.clientY, 180, 240);
              setStickyMenu({ id: note.id, x: pos.x, y: pos.y });
            }}
          >
            <div className="sticky-note-topbar">
              <button
                className="sticky-note-close"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setStickyNotes((prev) => prev.filter((item) => item.id !== note.id));
                }}
                aria-label="Close sticky note"
              />
              <span className="sticky-note-corner" />
            </div>
            <textarea
              className="sticky-note-text"
              value={note.text}
              onChange={(e) => setStickyNotes((prev) => prev.map((item) => item.id === note.id ? { ...item, text: e.target.value } : item))}
              onMouseDown={(e) => e.stopPropagation()}
            />
          </div>
        ))}
      </div>

      <div className="desktop-files-layer">
        {desktopFiles.map((file) => (
          <button
            key={file.id}
            className="desktop-file-shortcut"
            style={{ left: file.x, top: file.y, zIndex: draggingDesktopFileId === file.id ? 140 : 101 }}
            onMouseDown={(e) => beginDesktopFileDrag(file.id, e)}
            onDoubleClick={(e) => { e.stopPropagation(); openWindow(file.target as WindowKey); }}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const pos = clampMenuPosition(e.clientX, e.clientY, 220, 160);
              setDesktopItemMenu({ kind: "file", id: file.id, x: pos.x, y: pos.y });
            }}
            title="Double click to open"
          >
            <Icon name="file" className="desktop-file-svg" />
            <span>{file.label}</span>
          </button>
        ))}

        {desktopExeVisible && (
          <button
            className="desktop-file-shortcut"
            style={{ left: desktopExePos.x, top: desktopExePos.y, zIndex: draggingDesktopExe ? 140 : 101 }}
            onMouseDown={beginDesktopExeDrag}
            onDoubleClick={(e) => { e.stopPropagation(); openWindow("virus-file"); }}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const pos = clampMenuPosition(e.clientX, e.clientY, 220, 160);
              setDesktopItemMenu({ kind: "exe", id: "fun.exe", x: pos.x, y: pos.y });
            }}
            title="Double click to open"
          >
            <Icon name="file" className="desktop-file-svg" />
            <span>fun.exe</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {stickyMenu && (
          <motion.div
            className="desktop-context-menu sticky-color-menu"
            style={{ left: stickyMenu.x, top: stickyMenu.y }}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="menu-item button-reset" onClick={() => { setStickyNotes((prev) => prev.map((note) => note.id === stickyMenu.id ? { ...note, color: "yellow" } : note)); setStickyMenu(null); }}>Yellow</button>
            <button className="menu-item button-reset" onClick={() => { setStickyNotes((prev) => prev.map((note) => note.id === stickyMenu.id ? { ...note, color: "pink" } : note)); setStickyMenu(null); }}>Pink</button>
            <button className="menu-item button-reset" onClick={() => { setStickyNotes((prev) => prev.map((note) => note.id === stickyMenu.id ? { ...note, color: "blue" } : note)); setStickyMenu(null); }}>Blue</button>
            <button className="menu-item button-reset" onClick={() => { setStickyNotes((prev) => prev.map((note) => note.id === stickyMenu.id ? { ...note, color: "green" } : note)); setStickyMenu(null); }}>Green</button>
            <button className="menu-item button-reset" onClick={() => { setStickyNotes((prev) => prev.map((note) => note.id === stickyMenu.id ? { ...note, color: "purple" } : note)); setStickyMenu(null); }}>Purple</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {desktopItemMenu && (
          <motion.div
            className="desktop-context-menu desktop-item-menu"
            style={{ left: desktopItemMenu.x, top: desktopItemMenu.y }}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="menu-item button-reset" onClick={() => {
              if (desktopItemMenu.kind === "exe") openWindow("virus-file");
              else {
                const hit = desktopFiles.find((file) => file.id === desktopItemMenu.id);
                if (hit) openWindow(hit.target as WindowKey);
              }
              setDesktopItemMenu(null);
            }}>Open</button>
            <button className="menu-item button-reset" onClick={() => {
              if (desktopItemMenu.kind === "exe") {
                setDesktopExeVisible(false);
                setTrashItems((items) => [...items, { name: "fun.exe", kind: "Application" }]);
                pushToast("fun.exe moved to Trash");
              } else {
                setDesktopFiles((prev) => {
                  const hit = prev.find((file) => file.id === desktopItemMenu.id);
                  if (hit) {
                    setTrashItems((items) => [...items, { name: hit.label, kind: hit.kind === "pdf" ? "PDF document" : "TXT file" }]);
                    pushToast(`${hit.label} moved to Trash`);
                  }
                  return prev.filter((file) => file.id !== desktopItemMenu.id);
                });
              }
              setDesktopItemMenu(null);
            }}>Move to Trash</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="desktop-folders">
        {folders.map((folder) => (
          <button
            key={folder.id}
            className="desktop-folder"
            style={{ left: folderPositions[folder.id]?.x ?? FOLDER_POSITIONS[folder.id].x, top: folderPositions[folder.id]?.y ?? FOLDER_POSITIONS[folder.id].y }}
            onMouseDown={(e) => beginFolderDrag(folder.id, e)}
            onDoubleClick={(e) => { e.stopPropagation(); setPanel(null); openWindow(folder.id); }}
            onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); const pos = clampMenuPosition(e.clientX, e.clientY, 300, 420); setFolderMenu({ folderId: folder.id, x: pos.x, y: pos.y }); setDesktopMenu(null); setPanel(null); }}
            title="Double click to open"
          >
            <Icon name="folder" className="desktop-folder-svg" />
            {editingDesktopFolderId === folder.id ? (
              <input
                className="desktop-folder-rename"
                value={editingDesktopFolderValue}
                autoFocus
                onChange={(e) => setEditingDesktopFolderValue(e.target.value)}
                onBlur={commitDesktopFolderRename}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitDesktopFolderRename();
                  if (e.key === "Escape") { setEditingDesktopFolderId(null); setEditingDesktopFolderValue(""); }
                }}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : (
              <span>{folder.title}</span>
            )}
          </button>
        ))}
      </div>


      <AnimatePresence>
        {desktopMenu && (
          <motion.div
            className="desktop-context-menu"
            style={{ left: desktopMenu.x, top: desktopMenu.y }}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="menu-item button-reset" onClick={() => { createFolder(); setDesktopMenu(null); }}>New Folder</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { openWindow("about"); setDesktopMenu(null); }}>Get Info</button>
            <button className="menu-item button-reset" onClick={() => { setActiveSettingsSection("Wallpaper"); openWindow("settings"); setDesktopMenu(null); }}>Change Wallpaper…</button>
            <button className="menu-item button-reset" onClick={() => { setPanel("clock"); setDesktopMenu(null); }}>Edit Widgets…</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { cleanUpFolders(); setDesktopMenu(null); }}>Clean Up</button>
            <button className="menu-item button-reset" onClick={() => { cleanUpFolders(); setDesktopMenu(null); }}>Sort By</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { importFromIPhone(); setDesktopMenu(null); }}>Import from iPhone</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {folderMenu && (
          <motion.div
            className="desktop-context-menu folder-context-menu"
            style={{ left: folderMenu.x, top: folderMenu.y }}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="menu-item button-reset" onClick={() => { openWindow(folderMenu.folderId); setFolderMenu(null); }}>Open</button>
            <button className="menu-item button-reset" onClick={() => { pushToast("Kept Downloaded"); setFolderMenu(null); }}>Keep Downloaded</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { pushToast("Sync disabled for this item"); setFolderMenu(null); }}>Do Not Sync</button>
            <button className="menu-item button-reset" onClick={() => { moveFolderToTrash(folderMenu.folderId); setFolderMenu(null); }}>Move to Trash</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { openWindow("about"); setFolderMenu(null); }}>Get Info</button>
            <button className="menu-item button-reset" onClick={() => { startDesktopFolderRename(folderMenu.folderId); setFolderMenu(null); }}>Rename</button>
            <button className="menu-item button-reset" onClick={() => { duplicateFolder(folderMenu.folderId); setFolderMenu(null); }}>Duplicate</button>
            <button className="menu-item button-reset" onClick={() => { quickLookFolder(folderMenu.folderId); setFolderMenu(null); }}>Quick Look</button>
            <div className="desktop-context-divider" />
            <button className="menu-item button-reset" onClick={() => { createTextFileInFolder(folderMenu.folderId); setFolderMenu(null); }}>New Text File</button>
            <button className="menu-item button-reset" onClick={() => { createPdfInFolder(folderMenu.folderId); setFolderMenu(null); }}>New PDF</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panel === "display" && (
          <motion.div
            className="display-quick-panel"
            initial={{ opacity: 0, y: -8, x: 12 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -8, x: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="display-quick-title">Display</div>
            <div className="display-quick-slider-wrap">
              <input
                type="range"
                min={40}
                max={120}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="settings-slider display-quick-slider"
              />
            </div>

            <div className="display-quick-grid">
              <button className={`display-quick-tile ${themeMode === "dark" ? "active" : ""}`} onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}>
                <div className="display-quick-icon dark">◐</div>
                <div className="display-quick-label">Dark Mode</div>
                <div className="display-quick-sub">{themeMode === "dark" ? "On" : "Off"}</div>
              </button>

              <button className={`display-quick-tile ${nightShift ? "active warm" : ""}`} onClick={() => setNightShift((v) => !v)}>
                <div className="display-quick-icon warm">☀</div>
                <div className="display-quick-label">Night Shift</div>
                <div className="display-quick-sub">{nightShift ? "On Until Sunrise" : "Off"}</div>
              </button>

              <button className={`display-quick-tile ${reduceTransparency ? "active cool" : ""}`} onClick={() => setReduceTransparency((v) => !v)}>
                <div className="display-quick-icon cool">✺</div>
                <div className="display-quick-label">True Tone</div>
                <div className="display-quick-sub">{reduceTransparency ? "On" : "Off"}</div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {panel === "control" && (
          <motion.div
            className="control-center-panel"
            initial={{ opacity: 0, y: -8, x: 12 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -8, x: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="control-grid">
              <div className="control-card control-main-card">
                <button className="control-row-button" onClick={() => setWifiConnected((v) => !v)}>
                  <Icon name="wifi" className="control-row-icon" />
                  <div><div className="control-row-title">Wi‑Fi</div><div className="control-row-sub">{wifiConnected ? "lame5G" : "Off"}</div></div>
                </button>
                <button className="control-row-button" onClick={() => setBluetoothEnabled((v) => !v)}>
                  <Icon name="bluetooth" className="control-row-icon" />
                  <div><div className="control-row-title">Bluetooth</div><div className="control-row-sub">{bluetoothEnabled ? "On" : "Off"}</div></div>
                </button>
                <button className="control-row-button" onClick={() => setAirdropEnabledQuick((v) => !v)}>
                  <Icon name="airdrop" className="control-row-icon" />
                  <div><div className="control-row-title">AirDrop</div><div className="control-row-sub">{airdropEnabledQuick ? "Everyone" : "Off"}</div></div>
                </button>
              </div>
              <button className="control-card control-tile" onClick={() => setFocusMode((v) => !v)}>
                <Icon name="focus" className="control-tile-icon" />
                <div className="control-tile-label">Focus</div>
              </button>
              <button className="control-card control-tile" onClick={() => pushToast("Stage Manager toggled")}>
                <Icon name="control" className="control-tile-icon" />
                <div className="control-tile-label">Stage Manager</div>
              </button>
              <button className="control-card control-tile" onClick={() => pushToast("Screen Mirroring opened")}>
                <Icon name="display" className="control-tile-icon" />
                <div className="control-tile-label">Screen Mirroring</div>
              </button>
              <div className="control-card control-slider-card">
                <div className="control-card-title">Display</div>
                <input type="range" min={40} max={120} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="settings-slider" />
              </div>
              <div className="control-card control-slider-card">
                <div className="control-card-title">Sound</div>
                <input type="range" min={0} max={100} value={muted ? 0 : volume} onChange={(e) => { setMuted(false); setVolume(Number(e.target.value)); }} className="settings-slider" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panel === "clock" && (
          <motion.div
            className="notification-center-panel"
            initial={{ opacity: 0, y: -8, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -8, x: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="notification-stack">
              {notificationFeed.map((note) => (
                <div key={note.id} className="notification-card mini with-icon">
                  <div className="notification-app-icon">
                    <Icon name={note.app === "Messages" ? "messages" : note.app === "Notes" ? "notes" : note.app === "Camera" ? "camera" : "notifications"} className="notification-app-svg" />
                  </div>
                  <div className="notification-card-copy">
                    <div className="notification-topline">
                      <strong>{note.app}</strong>
                      <span>{note.time}</span>
                    </div>
                    <div className="notification-title">{note.title}</div>
                    <div className="notification-body">{note.body}</div>
                  </div>
                </div>
              ))}
              <div className="notification-card">
                <div className="notification-title">What’s New</div>
                <div className="notification-body">Place widgets directly on the desktop and add your iPhone widgets.</div>
                <button className="glass-button secondary widget-add-button" onClick={addDesktopWidget}>Add Widget</button>
              </div>
              <div className="widget-row">
                <div className="widget-card calendar-widget" draggable onDragStart={(e) => e.dataTransfer.setData("text/widget-kind", "calendar")}>
                  <div className="widget-small-title">WEDNESDAY</div>
                  <div className="widget-big-number">15</div>
                  <div className="widget-chip">Tax Day</div>
                </div>
                <div className="widget-card weather-widget" draggable onDragStart={(e) => e.dataTransfer.setData("text/widget-kind", "weather")}>
                  <div className="widget-small-title">London</div>
                  <div className="widget-big-temp">58°</div>
                  <div className="widget-subtext">Mostly Cloudy · H:58° L:47°</div>
                </div>
              </div>
              <div className="widget-card clocks-widget" draggable onDragStart={(e) => e.dataTransfer.setData("text/widget-kind", "clocks")}>
                <div className="world-clocks">
                  <div><div className="clock-face">🕘</div><div>Cupertino</div></div>
                  <div><div className="clock-face">🕘</div><div>Tokyo</div></div>
                  <div><div className="clock-face">🕘</div><div>Sydney</div></div>
                  <div><div className="clock-face">🕘</div><div>Paris</div></div>
                </div>
              </div>
              {showExtraWidget && (
                <div className="widget-card extra-widget">
                  <div className="notification-title">Notes Widget</div>
                  <div className="notification-body">drag widgets from here onto the desktop too.</div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {fakeVirusPanes.map((pane) => (
          <motion.div
            key={pane.id}
            className="virus-pane"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            style={{ left: pane.x, top: pane.y }}
            onMouseDown={(e) => beginVirusPaneDrag(pane.id, e)}
          >
            <div className="virus-pane-icon">!</div>
            <div className="virus-pane-title">ERROR</div>
            <div className="virus-pane-body">
              "fun.exe" triggered a critical compatibility warning.
              <br />
              <br />
              Your account device appears to be locked and may require a reset before future versions of lameOS can continue safely.
              <br />
              <br />
              Contact the developer for more information about lameOS.
            </div>
            <div className="virus-pane-actions">
              <button
                className="virus-pane-button secondary"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                Learn More…
              </button>
              <button
                className="virus-pane-button primary"
                onClick={(e) => {
                  e.stopPropagation();
                  multiplyVirusPanes(pane.id, pane.x, pane.y);
                }}
              >
                OK
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {quickLookDoc && (
          <motion.div className="quicklook-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuickLookDoc(null)}>
            <motion.div className="quicklook-card" initial={{ opacity: 0, scale: 0.96, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 14 }} onClick={(e) => e.stopPropagation()}>
              <div className="quicklook-title">{quickLookDoc.title}</div>
              <pre className="quicklook-content">{quickLookDoc.content}</pre>
              <button className="glass-button primary" onClick={() => setQuickLookDoc(null)}>close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {windows.filter((w) => !w.minimized).map((win) => (
          <WindowShell
            key={String(win.id)}
            data={win}
            active={win.z === maxZ}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onMaximize={() => toggleMaximizeWindow(win.id)}
            onMove={moveWindow}
            onResize={resizeWindow}
            bodyClassName={(getFolderById(String(win.id)) || win.id === "settings") ? "edge-window-body" : ""}
          >
            {(APP_META as any)[win.id] && win.id === "notes" && <textarea className="notes-area" value={notes} onChange={(e) => setNotes(e.target.value)} />}

            {(APP_META as any)[win.id] && win.id === "terminal" && <Terminal onToast={pushToast} onSecret={() => addMessage("system: terminal knows too much")} onOpen={(app) => openWindow(app)} />}

            {(APP_META as any)[win.id] && win.id === "camera" && (
              <div className="camera-wrap">
                {cameraReady && cameraAccess ? (
                  <video ref={videoRef} autoPlay muted playsInline className="camera-feed" style={{ filter }} />
                ) : (
                  <div className="camera-placeholder">{cameraAccess ? "allow camera access to use the live camera app" : "camera access is disabled in settings"}</div>
                )}
                <div className="camera-toolbar">
                  <span>{cameraReady && cameraAccess ? "Camera live" : "Camera blocked"}</span>
                  <div className="camera-toolbar-actions">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="glass-select">
                      <option value="none">No filter</option>
                      <option value="grayscale(1)">Mono</option>
                      <option value="sepia(0.9)">Sepia</option>
                      <option value="contrast(1.25) saturate(1.15)">Punchy</option>
                      <option value="blur(1.7px) saturate(1.15)">Dreamy</option>
                    </select>
                    <button className="glass-button primary" onClick={captureCameraPhoto}>Capture</button>
                  </div>
                </div>
              </div>
            )}

            {(APP_META as any)[win.id] && win.id === "settings" && (
              <SettingsPanel
                activeSection={activeSettingsSection}
                onSectionChange={setActiveSettingsSection}
                detailTitle={settingsDetailTitle}
                setDetailTitle={setSettingsDetailTitle}
                themeMode={themeMode}
                setThemeMode={setThemeMode}
                wallpaperMode={wallpaperMode}
                setWallpaperMode={setWallpaperMode}
                currentWallpaperPreviewUrl={currentWallpaperImage}
                customWallpaperUrl={customWallpaperUrl}
                uploadedWallpaperName={uploadedWallpaperName}
                selectWallpaper={(mode) => { setCustomWallpaperUrl(""); setWallpaperMode(mode); }}
                dynamicWallpaper={dynamicWallpaper}
                setDynamicWallpaper={setDynamicWallpaper}
                onUploadWallpaper={handleWallpaperUpload}
                displayMode={displayMode}
                setDisplayMode={setDisplayMode}
                accentMode={accentMode}
                setAccentMode={setAccentMode}
                dockMagnify={dockMagnify}
                setDockMagnify={setDockMagnify}
                dockSize={dockSize}
                setDockSize={setDockSize}
                volume={volume}
                setVolume={setVolume}
                muted={muted}
                setMuted={setMuted}
                notificationsEnabled={notificationsEnabled}
                setNotificationsEnabled={setNotificationsEnabled}
                notificationPreview={notificationPreview}
                setNotificationPreview={setNotificationPreview}
                reduceTransparency={reduceTransparency}
                setReduceTransparency={setReduceTransparency}
                nightShift={nightShift}
                setNightShift={setNightShift}
                focusMode={focusMode}
                setFocusMode={setFocusMode}
                micAccess={micAccess}
                setMicAccess={setMicAccess}
                cameraAccess={cameraAccess}
                setCameraAccess={setCameraAccess}
                locationAccess={locationAccess}
                setLocationAccess={setLocationAccess}
                reduceMotion={reduceMotion}
                setReduceMotion={setReduceMotion}
                boldText={boldText}
                setBoldText={setBoldText}
                increaseContrast={increaseContrast}
                setIncreaseContrast={setIncreaseContrast}
                onToast={pushToast}
              />
            )}

            {(APP_META as any)[win.id] && win.id === "messages" && (
              <div className="messages-pane full-height">
                <div className="messages-list">
                  {messages.map((m, i) => {
                    const outgoing = m.startsWith("you:");
                    const body = m.replace(/^you:\s*/, "").replace(/^them:\s*/, "").replace(/^system:\s*/, "");
                    return (
                      <motion.div key={i} className={`message-row ${outgoing ? "outgoing" : "incoming"} ${m.startsWith("system:") ? "system-row" : ""}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                        <div className={`message-bubble ${outgoing ? "outgoing" : "incoming"} ${m.startsWith("system:") ? "system" : ""}`}>
                          {body}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="message-compose">
                  <input className="message-input" value={messageInput} onChange={(e) => setMessageInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="type a fake message" />
                  <button className="glass-button primary" onClick={sendMessage}>send</button>
                </div>
              </div>
            )}

            {(APP_META as any)[win.id] && win.id === "about" && <AboutPanel />}
            {(APP_META as any)[win.id] && win.id === "stickies" && (
              <div className="stickies-pane">
                <div className="stickies-hero">
                  <div className="stickies-hero-icon"><Icon name="stickies" className="stickies-hero-svg" /></div>
                  <div>
                    <div className="stickies-hero-title">Stickies</div>
                    <div className="stickies-hero-sub">Post sticky notes around your desktop.</div>
                  </div>
                </div>
                <button className="glass-button primary" onClick={createStickyNote}>New Note</button>
                <div className="stickies-list">
                  {stickyNotes.map((note) => (
                    <div key={note.id} className="stickies-list-item">{note.text.split("\n")[0] || "Untitled note"}</div>
                  ))}
                </div>
              </div>
            )}
            {(APP_META as any)[win.id] && win.id === "pages" && (
              <PagesPanel
                title="Untitled.pdf"
                content={pagesContent}
                onChange={setPagesContent}
                readOnly={false}
              />
            )}

            {(WEB_META as any)[win.id] && <BrowserPanel site={WEB_META[win.id as WebKey]} onOpenSite={openWindow} />}

            {getFileDoc(String(win.id)) && (() => { const doc = getFileDoc(String(win.id)); if (!doc) return null; return doc.kind === "pdf" ? (
              <PagesPanel
                title={doc.title}
                content={doc.content}
                onChange={(value) => {
                  if (customFileDocs[String(win.id)]) setCustomFileDocs((prev) => ({ ...prev, [String(win.id)]: { ...prev[String(win.id)], content: value } }));
                }}
                readOnly={!customFileDocs[String(win.id)]}
              />
            ) : (
              <textarea
                className="file-editor"
                value={doc.content}
                onChange={(e) => {
                  if (customFileDocs[String(win.id)]) {
                    setCustomFileDocs((prev) => ({ ...prev, [String(win.id)]: { ...prev[String(win.id)], content: e.target.value } }));
                  } else {
                    setFileContents((prev) => ({ ...prev, [win.id as FileKey]: e.target.value }));
                  }
                }}
              />
            ); })()}

            {win.id === "folder-downloads" && <FinderPanel folder={{ id: "folder-downloads", title: "Downloads", items: downloadsItems }} onOpenItem={openFolderItem} onToast={pushToast} onCreateTextFile={createTextFileInFolder} onCreatePdfFile={createPdfInFolder} onCreateFolder={createFolder} onRenameItem={renameFolderItem} onMoveItemToTrash={moveFolderItemToTrash} clampMenuPosition={clampMenuPosition} customFileDocs={customFileDocs} onQuickLook={quickLookItem} onAddToDesktop={addFileToDesktop} />}
            {win.id === "trash-window" && <TrashPanel items={trashItems} />}
            {!!getFolderById(String(win.id)) && <FinderPanel folder={getFolderById(String(win.id))!} onOpenItem={openFolderItem} onToast={pushToast} onCreateTextFile={createTextFileInFolder} onCreatePdfFile={createPdfInFolder} onCreateFolder={createFolder} onRenameItem={renameFolderItem} onMoveItemToTrash={moveFolderItemToTrash} clampMenuPosition={clampMenuPosition} customFileDocs={customFileDocs} onQuickLook={quickLookItem} onAddToDesktop={addFileToDesktop} />}
          </WindowShell>
        ))}
      </AnimatePresence>

      <Dock openWindow={openWindow} windows={windows} dockMagnify={dockMagnify} trashRef={trashDropRef} trashCount={trashItems.length} trashHoverActive={trashHoverActive} hidden={windows.some((w) => w.maximized && !w.minimized)} onEmptyTrash={() => { setTrashItems([]); pushToast("Trash emptied"); }} />

      <div className="toast-stack">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              className="toast-card"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
            >
              <div className="toast-close">×</div>
              <div className="toast-app-icon">
                <Icon name={toast.icon} className="toast-app-svg" />
              </div>
              <div className="toast-card-copy">
                <div className="toast-card-header">
                  <strong>{toast.title}</strong>
                  <span>{toast.time}</span>
                </div>
                <div className="toast-card-body">{toast.body || toast.app}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}


function MenuBar({
  foolMenu,
  menus,
  wifiMenu,
  batteryMenu,
  panel,
  setPanel,
  clock,
  appName,
  onOpenLoogle
}: {
  foolMenu: { label: string; action: () => void }[];
  menus: { name: string; items: { label: string; action: () => void }[] }[];
  wifiMenu: { label: string; action: () => void }[];
  batteryMenu: { label: string; action: () => void }[];
  panel: string | null;
  setPanel: (v: string | null) => void;
  clock: string;
  appName: string;
  onOpenLoogle: () => void;
}) {
  return (
    <div className="menu-bar" onClick={(e) => e.stopPropagation()}>
      <div className="menu-left">
        <div className="menu-anchor-wrap">
          <button className={`menu-icon-anchor ${panel === "fool" ? "active" : ""}`} onClick={() => setPanel(panel === "fool" ? null : "fool")}>
            <FoolLogo className="menu-fool-icon" />
          </button>
          <AnimatePresence>
            {panel === "fool" && (
              <motion.div className="menu-dropdown" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.985 }}>
                {foolMenu.map((item) => (
                  <button key={item.label} className="menu-item button-reset" onClick={() => { item.action(); setPanel(null); }}>
                    {item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button className="menu-anchor active-app-name">{appName}</button>

        {menus.map((section) => (
          <div key={section.name} className="menu-anchor-wrap">
            <button className={`menu-anchor ${panel === section.name ? "active" : ""}`} onClick={() => setPanel(panel === section.name ? null : section.name)}>
              {section.name}
            </button>
            <AnimatePresence>
              {panel === section.name && (
                <motion.div className="menu-dropdown" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.985 }}>
                  {section.items.map((item) => (
                    <button key={item.label} className="menu-item button-reset" onClick={() => { item.action(); setPanel(null); }}>
                      {item.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="menu-right">
        <button className={`status-button ${panel === "display" ? "active" : ""}`} onClick={() => setPanel(panel === "display" ? null : "display")} aria-label="Displays">
          <Icon name="display" className="status-svg" />
        </button>
        <button className="status-button" onClick={onOpenLoogle} aria-label="Loogle">
          <Icon name="loogle" className="status-svg" />
        </button>
        <div className="menu-anchor-wrap status-wrap">
          <button className={`status-button ${panel === "wifi" ? "active" : ""}`} onClick={() => setPanel(panel === "wifi" ? null : "wifi")} aria-label="Wi‑Fi">
            <Icon name="wifi" className="status-svg" />
          </button>
          <AnimatePresence>
            {panel === "wifi" && (
              <motion.div className="menu-dropdown status-dropdown" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.985 }}>
                {wifiMenu.map((item) => <button key={item.label} className="menu-item button-reset" onClick={() => { item.action(); setPanel(null); }}>{item.label}</button>)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="menu-anchor-wrap status-wrap">
          <button className={`status-button ${panel === "battery" ? "active" : ""}`} onClick={() => setPanel(panel === "battery" ? null : "battery")} aria-label="Battery">
            <Icon name="battery" className="status-svg" />
          </button>
          <AnimatePresence>
            {panel === "battery" && (
              <motion.div className="menu-dropdown status-dropdown" initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.985 }}>
                {batteryMenu.map((item) => <button key={item.label} className="menu-item button-reset" onClick={() => { item.action(); setPanel(null); }}>{item.label}</button>)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button className={`status-button ${panel === "control" ? "active" : ""}`} onClick={() => setPanel(panel === "control" ? null : "control")} aria-label="Control Center">
          <Icon name="control" className="status-svg" />
        </button>
        <button className={`clock-pill ${panel === "clock" ? "active" : ""}`} onClick={() => setPanel(panel === "clock" ? null : "clock")}>{clock}</button>
      </div>
    </div>
  );
}



function Dock({
  openWindow,
  windows,
  dockMagnify,
  trashRef,
  trashCount,
  trashHoverActive,
  hidden,
  onEmptyTrash
}: {
  openWindow: (id: WindowKey) => void;
  windows: WindowState[];
  dockMagnify: boolean;
  trashRef: React.RefObject<HTMLButtonElement | null>;
  trashCount: number;
  trashHoverActive: boolean;
  hidden: boolean;
  onEmptyTrash: () => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [trashMenu, setTrashMenu] = useState<{ x: number; y: number } | null>(null);
  const apps: (AppKey | "loogle")[] = ["about", "notes", "stickies", "pages", "terminal", "camera", "messages", "settings", "loogle"];
  const utilityItems = [
    { id: "folder-downloads", label: "Downloads", icon: "downloads" as IconName },
    { id: "trash-window", label: "Trash", icon: "trash" as IconName }
  ];

  useEffect(() => {
    if (!trashMenu) return;
    const close = () => setTrashMenu(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [trashMenu]);

  const hoveredIndex = hovered ? [...apps, "folder-downloads", "trash-window"].indexOf(hovered) : -50;

  const calcStyle = (idx: number, id: string) => {
    const distance = Math.abs(idx - hoveredIndex);
    const scale = dockMagnify ? (hovered === id ? 1.28 : distance === 1 ? 1.15 : distance === 2 ? 1.07 : 1) : 1;
    const translateY = dockMagnify ? (hovered === id ? -12 : distance === 1 ? -5 : 0) : 0;
    return { transform: `translateY(${translateY}px) scale(${scale})` };
  };

  return (
    <div className={`dock-wrap ${hidden ? "hidden" : ""}`}>
      <div className="dock">
        {apps.map((app, idx) => {
          const active = windows.some((w) => w.id === app && !w.minimized);
          const label = app === "loogle" ? "loogle" : APP_META[app as AppKey].title;
          return (
            <motion.button
              key={app}
              className="dock-item"
              style={calcStyle(idx, app)}
              onMouseEnter={() => setHovered(app)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => openWindow(app === "loogle" ? "loogle" : app)}
              whileTap={{ scale: 0.96 }}
            >
              {hovered === app && <div className="dock-label">{label}</div>}
              <div className="dock-glow" />
              {app === "loogle" ? (
                <div className="dock-utility-icon loogle-dock-icon"><Icon name="loogle" className="dock-utility-svg loogle-svg loogle-equalized" /></div>
              ) : (
                <AppBadge app={app as AppKey} />
              )}
              {active && <span className="dock-indicator" />}
            </motion.button>
          );
        })}

        <div className="dock-separator" />

        {utilityItems.map((item, idx) => {
          const absoluteIndex = apps.length + idx;
          const active = windows.some((w) => w.id === item.id && !w.minimized);
          const isTrash = item.id === "trash-window";
          return (
            <motion.button
              key={item.id}
              ref={isTrash ? trashRef : undefined}
              className="dock-item dock-utility"
              style={calcStyle(absoluteIndex, item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => openWindow(item.id)}
              onContextMenu={isTrash ? (e) => {
                e.preventDefault();
                e.stopPropagation();
                setTrashMenu({ x: e.clientX, y: e.clientY });
              } : undefined}
              whileTap={{ scale: 0.96 }}
            >
              {hovered === item.id && <div className="dock-label">{item.label}</div>}
              <div className="dock-glow" />
              <div className={`dock-utility-icon ${isTrash ? "trash-icon-box" : ""} ${isTrash && trashHoverActive ? "trash-open" : ""}`}>
                <Icon name={item.icon} className="dock-utility-svg" />
                {isTrash && trashCount > 0 ? <span className="trash-filled-dot" /> : null}
              </div>
              {active && <span className="dock-indicator" />}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {trashMenu && (
          <motion.div
            className="dock-trash-menu"
            style={{ left: trashMenu.x, top: trashMenu.y }}
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="menu-item button-reset" onClick={() => { onEmptyTrash(); setTrashMenu(null); }}>
              {trashCount ? "Empty Trash" : "Trash is empty"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function WindowShell({
  data,
  active,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
  onResize,
  children,
  bodyClassName = ""
}: {
  data: WindowState;
  active: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (id: WindowKey, x: number, y: number) => void;
  onResize: (id: WindowKey, x: number, y: number, width: number, height: number) => void;
  children: React.ReactNode;
  bodyClassName?: string;
}) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  const startResize = (edge: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onFocus();
    const startX = e.clientX;
    const startY = e.clientY;
    const start = { x: data.x, y: data.y, width: data.width, height: data.height };

    const move = (ev: MouseEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      let x = start.x;
      let y = start.y;
      let width = start.width;
      let height = start.height;

      if (edge.includes("e")) width = start.width + dx;
      if (edge.includes("s")) height = start.height + dy;
      if (edge.includes("w")) { width = start.width - dx; x = start.x + dx; }
      if (edge.includes("n")) { height = start.height - dy; y = start.y + dy; }

      onResize(data.id, x, y, width, height);
    };

    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  return (
    <motion.div
      className={`window-shell ${active ? "active" : ""}`}
      style={{ left: data.x, top: data.y, width: data.width, height: data.height, zIndex: data.z }}
      initial={{ opacity: 0, scale: 0.965, y: 16, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: active ? 1 : 0.994, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.975, y: 16, filter: "blur(8px)" }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
      onMouseDown={onFocus}
    >
      <div
        className="window-titlebar"
        onDoubleClick={onMaximize}
        onMouseDown={(e) => {
          if (data.maximized) {
            onFocus();
            return;
          }
          drag.current = { dx: e.clientX - data.x, dy: e.clientY - data.y };
          onFocus();
          const move = (ev: MouseEvent) => onMove(data.id, ev.clientX - (drag.current?.dx ?? 0), ev.clientY - (drag.current?.dy ?? 0));
          const up = () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseup", up);
            drag.current = null;
          };
          window.addEventListener("mousemove", move);
          window.addEventListener("mouseup", up);
        }}
      >
        <div className="traffic-group">
          <button className="traffic red" onClick={(e) => { e.stopPropagation(); onClose(); }}><span>×</span></button>
          <button className="traffic yellow" onClick={(e) => { e.stopPropagation(); onMinimize(); }}><span>–</span></button>
          <button className="traffic green" onClick={(e) => { e.stopPropagation(); onMaximize(); }}><span>+</span></button>
        </div>
        <div className="window-title">{data.title}</div>
      </div>
      <div className={`window-body ${bodyClassName}`}>{children}</div>

      {!data.maximized && (
        <>
          <div className="resize-handle n" onMouseDown={(e) => startResize("n", e)} />
          <div className="resize-handle s" onMouseDown={(e) => startResize("s", e)} />
          <div className="resize-handle e" onMouseDown={(e) => startResize("e", e)} />
          <div className="resize-handle w" onMouseDown={(e) => startResize("w", e)} />
          <div className="resize-handle ne" onMouseDown={(e) => startResize("ne", e)} />
          <div className="resize-handle nw" onMouseDown={(e) => startResize("nw", e)} />
          <div className="resize-handle se" onMouseDown={(e) => startResize("se", e)} />
          <div className="resize-handle sw" onMouseDown={(e) => startResize("sw", e)} />
        </>
      )}
    </motion.div>
  );
}

function AppBadge({ app }: { app: AppKey }) {
  const meta = APP_META[app];
  return (
    <div className="app-badge" style={{ background: meta.color }}>
      <Icon name={meta.icon} className="app-badge-icon" />
    </div>
  );
}



function FinderPanel({
  folder,
  onOpenItem,
  onToast,
  onCreateTextFile,
  onCreatePdfFile,
  onCreateFolder,
  onRenameItem,
  onMoveItemToTrash,
  clampMenuPosition,
  customFileDocs,
  onQuickLook,
  onAddToDesktop
}: {
  folder: FolderData;
  onOpenItem: (item: FolderItem, mode?: "internal" | "external") => void;
  onToast: (text: string) => void;
  onCreateTextFile: (folderId: string) => void;
  onCreatePdfFile: (folderId: string) => void;
  onCreateFolder: () => void;
  onRenameItem: (folderId: string, target: string, nextLabel: string) => void;
  onMoveItemToTrash: (folderId: string, target: string) => void;
  clampMenuPosition: (x: number, y: number, width?: number, height?: number) => { x: number; y: number };
  customFileDocs: Record<string, { title: string; content: string; size: string; kind: "txt" | "pdf" }>;
  onQuickLook: (item: FolderItem) => void;
  onAddToDesktop: (item: FolderItem) => void;
}) {
  type FinderView = "current" | "downloads" | "recents" | "applications" | "airdrop";
  const [view, setView] = useState<FinderView>("current");
  const [selected, setSelected] = useState<string>("");
  const [menu, setMenu] = useState<{ x: number; y: number; itemKey?: string } | null>(null);
  const [editingItemKey, setEditingItemKey] = useState<string | null>(null);
  const [editingItemValue, setEditingItemValue] = useState("");
  const currentFolderId = folder.id;

  useEffect(() => {
    const close = () => setMenu(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  const applicationItems: FolderItem[] = [
    { type: "app", label: "About", target: "about" },
    { type: "app", label: "Notes", target: "notes" },
    { type: "app", label: "Pages", target: "pages" },
    { type: "app", label: "Terminal", target: "terminal" },
    { type: "app", label: "Camera", target: "camera" },
    { type: "app", label: "Messages", target: "messages" },
    { type: "app", label: "Settings", target: "settings" },
    { type: "web", label: "loogle", target: "loogle" },
      { type: "file", label: "fun.exe", target: "virus-file" }
  ];

  const downloadsView: FolderItem[] = [
    { type: "file", label: "info.txt", target: "abt-info" },
    { type: "file", label: "info.txt", target: "fool-info" },
    { type: "file", label: "notes.txt", target: "notes-file" },
    { type: "file", label: "ideas.txt", target: "ideas-file" },
    { type: "file", label: "todo.txt", target: "todo-file" },
    { type: "web", label: "abt.rip", target: "abtrip" },
    { type: "web", label: "fool.rip", target: "foolrip" },
    { type: "web", label: "loogle", target: "loogle" },
      { type: "file", label: "fun.exe", target: "virus-file" }
  ];

  const recentsView: FolderItem[] = [...folder.items].slice(0, 6);
  const visibleItems =
    view === "current" ? folder.items :
    view === "downloads" ? downloadsView :
    view === "applications" ? applicationItems :
    view === "recents" ? recentsView : [];

  const currentTitle =
    view === "current" ? folder.title :
    view === "downloads" ? "Downloads" :
    view === "applications" ? "Applications" :
    view === "recents" ? "Recents" : "AirDrop";

  const kindFor = (item: FolderItem) => item.type === "file" ? (String(item.label).endsWith(".pdf") ? "PDF document" : "TXT file") : item.type === "web" ? "Internet location" : "Application";
  const sizeFor = (item: FolderItem) => item.type === "file" ? (customFileDocs[String(item.target)]?.size ?? FILE_META[item.target as FileKey]?.size ?? "1 KB") : "--";
  const iconFor = (item: FolderItem) => item.type === "file" ? "file" : item.type === "web" ? "globe" : item.target === "pages" ? "file" : APP_META[item.target as AppKey].icon;

  const quickLookItem = (item: FolderItem) => onQuickLook(item);

  const handleOpen = (item: FolderItem) => {
    if (item.type === "web") {
      onOpenItem(item, "external");
      return;
    }
    onOpenItem(item, "internal");
  };

  const startRenameItem = (item: FolderItem) => {
    const key = `${item.label}-${String(item.target)}`;
    setEditingItemKey(key);
    setEditingItemValue(item.label);
    setMenu(null);
  };

  const commitRenameItem = (item: FolderItem) => {
    const key = `${item.label}-${String(item.target)}`;
    if (editingItemKey !== key) return;
    const next = editingItemValue.trim();
    if (next) onRenameItem(currentFolderId, String(item.target), next);
    setEditingItemKey(null);
    setEditingItemValue("");
  };

  return (
    <div className="finder-shell">
      <div className="finder-sidebar">
        <div className="finder-section-label">Favorites</div>
        <button className={`finder-side-item ${view === "airdrop" ? "active" : ""}`} onClick={() => setView("airdrop")}>
          <Icon name="folder" className="finder-side-icon" /> AirDrop
        </button>
        <button className={`finder-side-item ${view === "recents" ? "active" : ""}`} onClick={() => setView("recents")}>
          <Icon name="folder" className="finder-side-icon" /> Recents
        </button>
        <button className={`finder-side-item ${view === "applications" ? "active" : ""}`} onClick={() => setView("applications")}>
          <Icon name="folder" className="finder-side-icon" /> Applications
        </button>
        <button className={`finder-side-item ${view === "downloads" ? "active" : ""}`} onClick={() => setView("downloads")}>
          <Icon name="folder" className="finder-side-icon" /> Downloads
        </button>

        <div className="finder-section-label">Folders</div>
        <button className={`finder-side-item ${view === "current" ? "active" : ""}`} onClick={() => setView("current")}>
          <Icon name="folder" className="finder-side-icon" /> {folder.title}
        </button>
      </div>

      <div
        className="finder-main"
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const pos = clampMenuPosition(e.clientX, e.clientY, 260, 380);
          setMenu({ x: pos.x, y: pos.y });
        }}
      >
        <div className="finder-toolbar">
          <div className="finder-toolbar-left">
            <button className="finder-toolbar-button" onClick={() => setView("current")}>‹</button>
            <button className="finder-toolbar-button" onClick={() => setView("downloads")}>›</button>
            <div className="finder-title">{currentTitle}</div>
          </div>
          <div className="finder-toolbar-right">
            <button className="finder-toolbar-button" onClick={() => onToast("List view active")}>☰</button>
            <button className="finder-toolbar-button" onClick={() => onToast("Gallery view is not in this build yet")}>◫</button>
            <button className="finder-toolbar-button" onClick={() => onToast("Search is decorative for now")}>⌕</button>
          </div>
        </div>

        {view === "airdrop" ? (
          <div className="finder-empty-state">
            <Icon name="folder" className="finder-empty-icon" />
            <div className="finder-empty-title">AirDrop</div>
            <div className="finder-empty-text">No nearby devices found in this demo.</div>
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="finder-empty-state">
            <Icon name="folder" className="finder-empty-icon" />
            <div className="finder-empty-title">This folder is empty</div>
            <div className="finder-empty-text">Right click to create a .txt or .pdf file.</div>
          </div>
        ) : (
          <div className="finder-table">
            <div className="finder-head">
              <div>Name</div>
              <div>Date Modified</div>
              <div>Size</div>
              <div>Kind</div>
            </div>
            <div className="finder-body">
              {visibleItems.map((item) => {
                const itemKey = `${item.label}-${String(item.target)}`;
                return (
                  <button
                    key={`${currentTitle}-${itemKey}`}
                    className={`finder-row ${selected === itemKey ? "selected" : ""}`}
                    onClick={() => setSelected(itemKey)}
                    onDoubleClick={() => handleOpen(item)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelected(itemKey);
                      const pos = clampMenuPosition(e.clientX, e.clientY, 280, 260);
                      setMenu({ x: pos.x, y: pos.y, itemKey });
                    }}
                  >
                    <div className="finder-cell finder-name">
                      <Icon name={iconFor(item)} className="finder-row-svg" />
                      {editingItemKey === itemKey ? (
                        <input
                          className="finder-rename-input"
                          value={editingItemValue}
                          autoFocus
                          onChange={(e) => setEditingItemValue(e.target.value)}
                          onBlur={() => commitRenameItem(item)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitRenameItem(item);
                            if (e.key === "Escape") { setEditingItemKey(null); setEditingItemValue(""); }
                          }}
                          onMouseDown={(e) => e.stopPropagation()}
                        />
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </div>
                    <div className="finder-cell">Today at 8:15 PM</div>
                    <div className="finder-cell">{sizeFor(item)}</div>
                    <div className="finder-cell">{kindFor(item)}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <AnimatePresence>
          {menu && (
            <motion.div
              className="desktop-context-menu finder-inline-menu"
              style={{ left: menu.x, top: menu.y }}
              initial={{ opacity: 0, scale: 0.98, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -4 }}
              onClick={(e) => e.stopPropagation()}
            >
              {menu.itemKey ? (
                (() => {
                  const item = visibleItems.find((entry) => `${entry.label}-${String(entry.target)}` === menu.itemKey);
                  if (!item) return null;
                  return (
                    <>
                      <button className="menu-item button-reset" onClick={() => { handleOpen(item); setMenu(null); }}>Open</button>
                      <div className="desktop-context-divider" />
                      <button className="menu-item button-reset" onClick={() => startRenameItem(item)}>Rename</button>
                      <button className="menu-item button-reset" onClick={() => { onMoveItemToTrash(currentFolderId, String(item.target)); setMenu(null); }}>Move to Trash</button>
                      <button className="menu-item button-reset" onClick={() => { onToast(`Get Info for ${item.label}`); setMenu(null); }}>Get Info</button>
                      <button className="menu-item button-reset" onClick={() => { quickLookItem(item); setMenu(null); }}>Quick Look</button>
                      {item.type === "file" && <button className="menu-item button-reset" onClick={() => { onAddToDesktop(item); setMenu(null); }}>Add to Desktop</button>}
                    </>
                  );
                })()
              ) : (
                <>
                  <button className="menu-item button-reset" onClick={() => { onCreateFolder(); setMenu(null); }}>New Folder</button>
                  <div className="desktop-context-divider" />
                  <button className="menu-item button-reset" onClick={() => { onToast(`Get Info for ${currentTitle}`); setMenu(null); }}>Get Info</button>
                  <div className="desktop-context-divider" />
                  <button className="menu-item button-reset" onClick={() => { onToast("View menu opened"); setMenu(null); }}>View</button>
                  <button className="menu-item button-reset" onClick={() => { onToast("Use Groups toggled"); setMenu(null); }}>Use Groups</button>
                  <button className="menu-item button-reset" onClick={() => { onToast("Sort By opened"); setMenu(null); }}>Sort By</button>
                  <button className="menu-item button-reset" onClick={() => { onToast("Show View Options opened"); setMenu(null); }}>Show View Options</button>
                  <div className="desktop-context-divider" />
                  <button className="menu-item button-reset" onClick={() => { if (view === "current") onCreateTextFile(folder.id); setMenu(null); }}>New .txt</button>
                  <button className="menu-item button-reset" onClick={() => { if (view === "current") onCreatePdfFile(folder.id); setMenu(null); }}>New .pdf</button>
                  <div className="desktop-context-divider" />
                  <button className="menu-item button-reset" onClick={() => { onToast("Imported from iPhone"); setMenu(null); }}>Import from iPhone</button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function BrowserPanel({
  site,
  onOpenSite
}: {
  site: { title: string; url: string; description: string; accent: string };
  onOpenSite: (id: WindowKey) => void;
}) {
  const visualApps = [
    { label: "Wikipedia", target: "wiki" as WebKey, icon: "W" },
    { label: "YouTube", target: "youtube" as WebKey, icon: "▶" },
    { label: "Roblox", target: "roblox" as WebKey, icon: "R" },
    { label: "Discord", target: "discord" as WebKey, icon: "D" }
  ];

  if (site.title === "loogle") {
    return (
      <div className="browser-panel loogle-panel">
        <div className="browser-bar">
          <div className="browser-dots"><span /><span /><span /></div>
          <div className="browser-url">https://loogle.lame</div>
        </div>
        <div className="loogle-home">
          <div className="loogle-brand-wrap">
            <Icon name="loogle" className="loogle-brand-icon" />
            <div className="loogle-brand">loogle</div>
          </div>
          <div className="loogle-search">
            <input placeholder="Search the fake web" readOnly />
          </div>
          <div className="loogle-grid">
            {visualApps.map((app) => (
              <button key={app.label} className="loogle-tile" onClick={() => onOpenSite(app.target)}>
                <div className="loogle-tile-icon">{app.icon}</div>
                <div>{app.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="browser-panel">
      <div className="browser-bar">
        <div className="browser-dots"><span /><span /><span /></div>
        <div className="browser-url">{site.url}</div>
      </div>
      <div className="browser-body">
        <div className="browser-hero" style={{ background: site.accent }}>
          <FoolLogo className="browser-logo" />
          <div className="browser-title">{site.title}</div>
        </div>
        <p>{site.description}</p>
        <button className="glass-button secondary" onClick={() => window.open(site.url, "_blank")}>open link</button>
      </div>
    </div>
  );
}

function Terminal({ onSecret, onOpen, onToast }: { onSecret: () => void; onOpen: (app: AppKey) => void; onToast: (text: string) => void; }) {
  const [lines, setLines] = useState<string[]>(["lameOS terminal ready", "type help"]);
  const [input, setInput] = useState("");

  const run = () => {
    const value = input.trim();
    if (!value) return;
    if (value === "clear") {
      setLines(["lameOS terminal ready", "type help"]);
      setInput("");
      return;
    }
    let response = "command not found";
    if (value === "help") response = "help, ls, whoami, open camera, open notes, open settings, clear, secret";
    if (value === "ls") response = "abt.rip  fool.rip  my stuff  projects  notes  terminal";
    if (value === "whoami") response = "you are the user allegedly";
    if (value === "open camera") { onOpen("camera"); onToast("Camera opened"); response = "opening camera"; }
    if (value === "open notes") { onOpen("notes"); onToast("Notes opened"); response = "opening notes"; }
    if (value === "open settings") { onOpen("settings"); onToast("Settings opened"); response = "opening settings"; }
    if (value === "secret") { response = "okay fine secret accepted"; onSecret(); onToast("Secret unlocked"); }
    setLines((prev) => [...prev, `$ ${value}`, response]);
    setInput("");
  };

  return (
    <div className="terminal-wrap">
      <div className="terminal-lines">{lines.map((line, i) => <div key={i}>{line}</div>)}</div>
      <div className="terminal-input-row">
        <span>$</span>
        <input className="terminal-input" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} />
      </div>
    </div>
  );
}


function SettingsPanel(props: {
  activeSection: string;
  onSectionChange: (v: string) => void;
  detailTitle: string;
  setDetailTitle: (v: string) => void;
  themeMode: ThemeMode; setThemeMode: (v: ThemeMode) => void;
  wallpaperMode: WallpaperMode; setWallpaperMode: (v: WallpaperMode) => void;
  currentWallpaperPreviewUrl: string;
  customWallpaperUrl: string;
  uploadedWallpaperName: string;
  selectWallpaper: (mode: WallpaperMode) => void;
  dynamicWallpaper: boolean; setDynamicWallpaper: (v: boolean) => void;
  onUploadWallpaper: (file: File | null) => void;
  displayMode: DisplayMode; setDisplayMode: (v: DisplayMode) => void;
  accentMode: AccentMode; setAccentMode: (v: AccentMode) => void;
  dockMagnify: boolean; setDockMagnify: (v: boolean) => void;
  dockSize: number; setDockSize: (v: number) => void;
  volume: number; setVolume: (v: number) => void;
  muted: boolean; setMuted: (v: boolean) => void;
  notificationsEnabled: boolean; setNotificationsEnabled: (v: boolean) => void;
  notificationPreview: string; setNotificationPreview: (v: string) => void;
  reduceTransparency: boolean; setReduceTransparency: (v: boolean) => void;
  nightShift: boolean; setNightShift: (v: boolean) => void;
  focusMode: boolean; setFocusMode: (v: boolean) => void;
  micAccess: boolean; setMicAccess: (v: boolean) => void;
  cameraAccess: boolean; setCameraAccess: (v: boolean) => void;
  locationAccess: boolean; setLocationAccess: (v: boolean) => void;
  reduceMotion: boolean; setReduceMotion: (v: boolean) => void;
  boldText: boolean; setBoldText: (v: boolean) => void;
  increaseContrast: boolean; setIncreaseContrast: (v: boolean) => void;
  onToast: (text: string) => void;
}) {
  const {
    activeSection, onSectionChange, detailTitle, setDetailTitle,
    themeMode, setThemeMode, wallpaperMode, setWallpaperMode, currentWallpaperPreviewUrl, customWallpaperUrl, uploadedWallpaperName, selectWallpaper, dynamicWallpaper, setDynamicWallpaper, onUploadWallpaper, displayMode, setDisplayMode,
    accentMode, setAccentMode, dockMagnify, setDockMagnify, dockSize, setDockSize,
    volume, setVolume, muted, setMuted, notificationsEnabled, setNotificationsEnabled,
    notificationPreview, setNotificationPreview, reduceTransparency, setReduceTransparency,
    nightShift, setNightShift, focusMode, setFocusMode, micAccess, setMicAccess,
    cameraAccess, setCameraAccess, locationAccess, setLocationAccess,
    reduceMotion, setReduceMotion, boldText, setBoldText, increaseContrast, setIncreaseContrast
  } = props;

  const [autoUpdates, setAutoUpdates] = useState(true);
  const [storageOptimize, setStorageOptimize] = useState(true);
  const [airdropEnabled, setAirdropEnabled] = useState(false);
  const [language, setLanguage] = useState("English");
  const [shareEnabled, setShareEnabled] = useState(false);
  const [timeMachineEnabled, setTimeMachineEnabled] = useState(false);
  const [startupDisk, setStartupDisk] = useState("Macintosh HD");
  const [showOnAllSpaces, setShowOnAllSpaces] = useState(true);

  const selectedWallpaperLabel =
    customWallpaperUrl
      ? uploadedWallpaperName || "Custom Photo"
      : (WALLPAPER_LIBRARY.find((item) => item.id === wallpaperMode)?.label ?? wallpaperMode);

  const dynamicWallpaperCards = WALLPAPER_LIBRARY.filter((item) => item.section === "dynamic");
  const classicWallpaperCards = WALLPAPER_LIBRARY.filter((item) => item.section === "classic");

  const openDetail = (label: string) => {
    setDetailTitle(label);
  };

  const generalDetailNode = (() => {
    switch (detailTitle) {
      case "About":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="About lameOS" text="lameOS Finder Demo v22. Signed in as user with a lame account. This panel lives inside the settings window now instead of using a toast." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Version"><span>v22</span></SettingsBlock>
              <SettingsBlock title="Computer Name"><span>lameOS Mac</span></SettingsBlock>
              <SettingsBlock title="Chip"><span>Apple Silicon</span></SettingsBlock>
            </div>
          </div>
        );
      case "Software Update":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Software Update" text="Your fake system is up to date. Automatic updates can be turned on or off here." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Automatic Updates"><Toggle value={autoUpdates} onChange={setAutoUpdates} /></SettingsBlock>
            </div>
          </div>
        );
      case "Storage":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Storage" text="This is a fake storage overview panel inside settings." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Used"><span>61 GB of 256 GB</span></SettingsBlock>
              <SettingsBlock title="Optimize Storage"><Toggle value={storageOptimize} onChange={setStorageOptimize} /></SettingsBlock>
            </div>
          </div>
        );
      case "AirDrop & Handoff":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="AirDrop & Handoff" text="Turn sharing between devices on or off here." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="AirDrop"><Toggle value={airdropEnabled} onChange={setAirdropEnabled} /></SettingsBlock>
            </div>
          </div>
        );
      case "Date & Time":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Date & Time" text="This fake panel shows that date and time settings opened in the window." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Time Zone"><span>Local</span></SettingsBlock>
              <SettingsBlock title="Set Automatically"><Toggle value={true} onChange={() => {}} /></SettingsBlock>
            </div>
          </div>
        );
      case "Language & Region":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Language & Region" text="Choose a preferred language here." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Language">
                <Segmented options={["English", "Spanish", "French"]} value={language} onChange={setLanguage} />
              </SettingsBlock>
            </div>
          </div>
        );
      case "Login Items & Extensions":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Login Items & Extensions" text="Manage fake login items and background helpers here." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Open Messages at Login"><Toggle value={true} onChange={() => {}} /></SettingsBlock>
            </div>
          </div>
        );
      case "Sharing":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Sharing" text="Control device sharing options." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="File Sharing"><Toggle value={shareEnabled} onChange={setShareEnabled} /></SettingsBlock>
            </div>
          </div>
        );
      case "Startup Disk":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Startup Disk" text="Choose a fake startup disk." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Startup Disk">
                <Segmented options={["Macintosh HD", "External SSD"]} value={startupDisk} onChange={setStartupDisk} />
              </SettingsBlock>
            </div>
          </div>
        );
      case "Time Machine":
        return (
          <div className="settings-detail-stack">
            <DetailCard title="Time Machine" text="Enable fake backup behavior here." />
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Back Up Automatically"><Toggle value={timeMachineEnabled} onChange={setTimeMachineEnabled} /></SettingsBlock>
            </div>
          </div>
        );
      default:
        return <DetailCard title={detailTitle} text="Select something in settings to view its panel here." />;
    }
  })();

  return (
    <div className="settings-shell">
      <div className="settings-sidebar">
        <div className="settings-search-wrap">
          <input className="settings-search" placeholder="Search" />
        </div>

        <div className="settings-account-card">
          <div className="settings-avatar">u</div>
          <div>
            <div className="settings-account-name">user</div>
            <div className="settings-account-sub">lame account</div>
          </div>
        </div>

        <div className="settings-sidebar-list">
          {SETTINGS_NAV.map((section) => (
            <button
              key={section.id}
              className={`settings-nav-item ${activeSection === section.id ? "active" : ""}`}
              onClick={() => { onSectionChange(section.id); setDetailTitle(section.label); }}
            >
              <Icon name={section.icon} className="settings-nav-svg" />
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="settings-main">
        <div className="settings-main-hero">
          <div className="settings-hero-icon-wrap"><Icon name={(SETTINGS_NAV.find((s) => s.id === activeSection)?.icon ?? "settings") as IconName} className="settings-hero-svg" /></div>
          <div className="settings-hero-title">{activeSection}</div>
          <div className="settings-hero-sub">Manage your overall setup and preferences for this fake lameOS desktop.</div>
        </div>

        {activeSection === "General" && (
          <div className="settings-general-grid">
            <div className="settings-card">
              {["About", "Software Update", "Storage", "AirDrop & Handoff", "Date & Time", "Language & Region", "Login Items & Extensions", "Sharing", "Startup Disk", "Time Machine"].map((row) => (
                <button key={row} className="settings-row-button" onClick={() => openDetail(row)}>
                  <div className="settings-row-left"><Icon name="general" className="settings-row-svg" /><span>{row}</span></div>
                  <span className="settings-row-chevron">›</span>
                </button>
              ))}
            </div>
            <div>{generalDetailNode}</div>
          </div>
        )}

        {activeSection === "Appearance" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Theme">
                <Segmented options={["dark", "light"]} value={themeMode} onChange={(v) => setThemeMode(v as ThemeMode)} />
              </SettingsBlock>
              <SettingsBlock title="Accent Color">
                <Segmented options={["blue", "purple", "pink", "green"]} value={accentMode} onChange={(v) => setAccentMode(v as AccentMode)} />
              </SettingsBlock>
              <SettingsBlock title="Reduce Transparency">
                <Toggle value={reduceTransparency} onChange={setReduceTransparency} />
              </SettingsBlock>
            </div>
            <DetailCard title="Appearance" text="Changing theme, accent, and transparency updates the desktop immediately." />
          </>
        )}

        {activeSection === "Displays" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="UI Zoom">
                <Segmented options={["standard", "zoomed"]} value={displayMode} onChange={(v) => setDisplayMode(v as DisplayMode)} />
              </SettingsBlock>
              <SettingsBlock title="Night Shift">
                <Toggle value={nightShift} onChange={setNightShift} />
              </SettingsBlock>
            </div>
            <DetailCard title="Displays" text="Zoom changes the desktop text scale and Night Shift adds a warmer display tint." />
          </>
        )}

        {activeSection === "Wallpaper" && (
          <div className="wallpaper-settings-pane">
            <div className="wallpaper-current-row">
              <div className="wallpaper-current-thumb" style={currentWallpaperPreviewUrl ? { backgroundImage: `url(${currentWallpaperPreviewUrl})` } : undefined} />

              <div className="wallpaper-current-controls">
                <div className="wallpaper-info-row">
                  <div className="wallpaper-selected-name">{selectedWallpaperLabel}</div>
                  <div className="wallpaper-fit-pill">Fill Screen ▾</div>
                </div>
                <div className="wallpaper-info-row secondary">
                  <div className="wallpaper-selected-name small">Show on all Spaces</div>
                  <Toggle value={showOnAllSpaces} onChange={setShowOnAllSpaces} />
                </div>
                <div className="wallpaper-action-row">
                  <input
                    id="wallpaper-file-input"
                    type="file"
                    accept="image/*"
                    className="wallpaper-hidden-input"
                    onChange={(e) => onUploadWallpaper(e.target.files?.[0] ?? null)}
                  />
                  <button className="wallpaper-action-button" onClick={() => (document.getElementById("wallpaper-file-input") as HTMLInputElement | null)?.click()}>
                    Add Photo ▾
                  </button>
                  <button className="wallpaper-action-button secondary" onClick={() => (document.getElementById("wallpaper-file-input") as HTMLInputElement | null)?.click()}>
                    Select File ▾
                  </button>
                </div>
              </div>
            </div>

            <div className="wallpaper-section-title">Your Photos</div>
            <div className="wallpaper-photo-grid">
              {customWallpaperUrl ? (
                <button className="wallpaper-card selected" onClick={() => {}}>
                  <div className="wallpaper-card-thumb" style={{ backgroundImage: `url(${customWallpaperUrl})` }} />
                  <div className="wallpaper-card-label">{uploadedWallpaperName || "Custom Photo"}</div>
                </button>
              ) : (
                <div className="wallpaper-empty-card">No photo selected yet.</div>
              )}
            </div>

            <div className="wallpaper-section-title row">Dynamic Wallpapers <span>Show Less</span></div>
            <div className="wallpaper-card-grid">
              {dynamicWallpaperCards.map((item) => (
                <button
                  key={item.id}
                  className={`wallpaper-card ${wallpaperMode === item.id && !customWallpaperUrl ? "selected" : ""}`}
                  onClick={() => selectWallpaper(item.id)}
                >
                  <div
                    className="wallpaper-card-thumb"
                    style={item.thumb ? { backgroundImage: `url(${item.id === "desert" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/desert-night.png" : item.thumb) : item.id === "catalina" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/catalina-night.jpg" : item.thumb) : item.id === "bigsur" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/big-sur-dark.jpg" : item.thumb) : item.id === "monterey" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/monterey-dark.jpg" : item.thumb) : item.id === "ventura" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/ventura-dark.jpg" : item.thumb) : item.id === "sonoma" ? ((themeMode === "dark" || nightShift) ? "/wallpapers/sonoma-dark.jpg" : item.thumb) : item.thumb})` } : undefined}
                  >
                    <div className="wallpaper-dynamic-badge">◐</div>
                  </div>
                  <div className="wallpaper-card-label">{item.label}</div>
                </button>
              ))}
            </div>

            <div className="wallpaper-section-title">Classic Mac Backgrounds</div>
            <div className="wallpaper-card-grid">
              {classicWallpaperCards.map((item) => (
                <button
                  key={item.id}
                  className={`wallpaper-card ${wallpaperMode === item.id && !customWallpaperUrl ? "selected" : ""}`}
                  onClick={() => selectWallpaper(item.id)}
                >
                  <div className="wallpaper-card-thumb" style={item.thumb ? { backgroundImage: `url(${item.thumb})` } : undefined} />
                  <div className="wallpaper-card-label">{item.label}</div>
                </button>
              ))}
            </div>

            <div className="settings-detail-card wallpaper-detail-note">
              <div className="settings-detail-title">Wallpaper</div>
              <div className="settings-detail-text">
                Custom photos use the system file picker. Desert switches between day and night with night mode. Liquid uses a lightweight animated background.
              </div>
            </div>
          </div>
        )}

        {activeSection === "Desktop & Dock" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Dock Magnification">
                <Toggle value={dockMagnify} onChange={setDockMagnify} />
              </SettingsBlock>
              <SettingsBlock title="Dock Size">
                <Slider min={54} max={86} value={dockSize} onChange={setDockSize} />
              </SettingsBlock>
            </div>
            <DetailCard title="Desktop & Dock" text="Dock size and magnification update live on the desktop." />
          </>
        )}

        {activeSection === "Notifications" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Allow Notifications">
                <Toggle value={notificationsEnabled} onChange={setNotificationsEnabled} />
              </SettingsBlock>
              <SettingsBlock title="Preview Style">
                <Segmented options={["Always", "When Unlocked", "Never"]} value={notificationPreview} onChange={setNotificationPreview} />
              </SettingsBlock>
            </div>
            <DetailCard title="Notifications" text="This controls whether fake alerts should be considered on or off." />
          </>
        )}

        {activeSection === "Sound" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Muted">
                <Toggle value={muted} onChange={setMuted} />
              </SettingsBlock>
              <SettingsBlock title="Volume">
                <Slider min={0} max={100} value={volume} onChange={setVolume} />
              </SettingsBlock>
            </div>
            <DetailCard title="Sound" text="Muted and volume are live state changes for the fake system." />
          </>
        )}

        {activeSection === "Focus" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Focus Mode">
                <Toggle value={focusMode} onChange={setFocusMode} />
              </SettingsBlock>
            </div>
            <DetailCard title="Focus" text="Focus mode is interactive and saved in the current session." />
          </>
        )}

        {activeSection === "Privacy & Security" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Camera Access">
                <Toggle value={cameraAccess} onChange={setCameraAccess} />
              </SettingsBlock>
              <SettingsBlock title="Microphone Access">
                <Toggle value={micAccess} onChange={setMicAccess} />
              </SettingsBlock>
              <SettingsBlock title="Location Services">
                <Toggle value={locationAccess} onChange={setLocationAccess} />
              </SettingsBlock>
            </div>
            <DetailCard title="Privacy & Security" text="Disabling camera access affects the fake camera window immediately." />
          </>
        )}

        
        {activeSection === "Accessibility" && (
          <>
            <div className="settings-card settings-form-card">
              <SettingsBlock title="Reduce Motion">
                <Toggle value={reduceMotion} onChange={setReduceMotion} />
              </SettingsBlock>
              <SettingsBlock title="Bold Text">
                <Toggle value={boldText} onChange={setBoldText} />
              </SettingsBlock>
              <SettingsBlock title="Increase Contrast">
                <Toggle value={increaseContrast} onChange={setIncreaseContrast} />
              </SettingsBlock>
            </div>
            <DetailCard title="Accessibility" text="These controls now update the fake desktop UI instead of staying as a placeholder." />
          </>
        )}
      </div>
    </div>
  );
}

function SettingsBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="settings-control-row">
      <div className="settings-control-title">{title}</div>
      <div>{children}</div>
    </div>
  );
}

function DetailCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="settings-detail-card">
      <div className="settings-detail-title">{title}</div>
      <div className="settings-detail-text">{text}</div>
    </div>
  );
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button className={`toggle ${value ? "on" : ""}`} onClick={() => onChange(!value)}><span /></button>
  );
}

function Slider({ min, max, value, onChange }: { min: number; max: number; value: number; onChange: (v: number) => void }) {
  return <input className="settings-slider" type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} />;
}

function Segmented({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="segmented">
      {options.map((option) => (
        <button key={option} className={`segmented-item ${value === option ? "active" : ""}`} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}



function TrashPanel({ items }: { items: { name: string; kind: string }[] }) {
  return (
    <div className="trash-panel">
      <div className="trash-icon-wrap">
        <Icon name="trash" className="trash-panel-icon" />
      </div>
      <div className="trash-panel-title">{items.length ? "Trash" : "Trash is empty"}</div>
      {items.length ? (
        <div className="trash-list">
          {items.map((item, index) => (
            <div key={`${item.name}-${index}`} className="trash-list-row">
              <span>{item.name}</span>
              <span>{item.kind}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="trash-panel-text">Drag desktop folders onto the Trash icon in the dock to move them here.</div>
      )}
    </div>
  );
}



function PagesPanel({
  title,
  content,
  onChange,
  readOnly = false
}: {
  title: string;
  content: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}) {
  const exportPdf = () => {
    const escapePdf = (value: string) =>
      value
        .replace(/\\/g, "\\\\")
        .replace(/\(/g, "\\(")
        .replace(/\)/g, "\\)");

    const lines = content.split("\n");
    const textCommands = lines
      .map((line, index) => `1 0 0 1 72 ${760 - index * 18} Tm (${escapePdf(line)}) Tj`)
      .join("\n");

    const stream = `BT
/F1 12 Tf
${textCommands}
ET`;

    const objects = [
      "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
      "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
      "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj",
      "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
      `5 0 obj << /Length ${stream.length} >> stream
${stream}
endstream endobj`
    ];

    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj + "\n";
    }

    const xrefPos = pdf.length;
    pdf += `xref
0 ${objects.length + 1}
`;
    pdf += "0000000000 65535 f \n";
    pdf += offsets
      .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
      .join("");
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefPos}
%%EOF`;

    const blob = new Blob([pdf], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = title.endsWith(".pdf") ? title : `${title}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pages-panel">
      <div className="pages-toolbar">
        <div className="pages-doc-title">{title}</div>
        <div className="pages-toolbar-actions">
          <button className="glass-button secondary" onClick={exportPdf}>Export</button>
        </div>
      </div>
      <div className="pages-canvas-wrap">
        <textarea
          className="pages-editor"
          value={content}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
        />
      </div>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="about-panel">
      <div className="about-logo"><FoolLogo className="about-logo-img" /></div>
      <h2>lameOS Finder Demo</h2>
      <p>This build uses real folder icons, finder-style folder windows, .txt files, a hat menu in the top left, a notification center, and a more complete fake settings app.</p>
      <ul>
        <li>open abt.rip and fool.rip folders</li>
        <li>edit the txt files</li>
        <li>use settings to change theme, wallpaper, display zoom, dock size, notifications, sound, and privacy toggles</li>
      </ul>
    </div>
  );
}
