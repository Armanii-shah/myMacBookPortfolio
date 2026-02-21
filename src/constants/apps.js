/* ============================================================
   apps.js  —  App definitions used by Sidebar, Dock & Windows
   ============================================================ */

import {
  FiUser, FiFolder, FiCode, FiTerminal, FiMail,
} from "react-icons/fi";

export const APPS = [
  { id: "about",    label: "About Me",  color: "#ef4444", Icon: FiUser     },
  { id: "projects", label: "Projects",  color: "#a855f7", Icon: FiFolder   },
  { id: "skills",   label: "Skills",    color: "#22c55e", Icon: FiCode     },
  { id: "terminal", label: "Terminal",  color: "#111827", Icon: FiTerminal },
  { id: "contact",  label: "Contact",   color: "#3b82f6", Icon: FiMail     },
];