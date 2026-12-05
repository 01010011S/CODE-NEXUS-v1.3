import { useEffect, useState, type ReactNode } from "react";
import { BarChart3, Bell, Bookmark, CheckSquare, Compass, LogOut, Menu, Moon, Settings as SettingsIcon, Sun, Trophy, Users, X } from "lucide-react";
import { NavLink, Navigate, useNavigate } from "./router";
import { useAppStore } from "./store/useAppStore";
import { PointerMotion } from "./components/PointerMotion";
import { MouseFollower, NotebookBackground, PageTransition } from "./components/notebook";

const nav = [["Home","/home",Compass],["Saved Hackathons","/saved",Bookmark],["Compare","/compare",BarChart3],["Team Management","/teams",Users],["My Progress","/progress",Trophy],["Task Tracking","/tasks",CheckSquare],["My Profile","/profile",Users],["Notifications","/notifications",Bell],["Settings","/settings",SettingsIcon]] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const authenticated = useAppStore((s) => s.authenticated);
  const profile = useAppStore((s) => s.profile);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);
  if (!authenticated) return <Navigate to="/login" replace />;
  return <><NotebookBackground/><MouseFollower/><div className="app-shell"><PointerMotion/>
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <button className="icon-btn btn mobile-menu" style={{position:"absolute",right:8,top:8}} onClick={() => setOpen(false)} aria-label="Close navigation menu"><X size={17}/></button>
      <div className="brand"><div className="brand-mark">CN</div>Code Nexus</div>
      <nav className="nav">{nav.map(([label, path, Icon]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={17}/>{label}</NavLink>)}</nav>
      <div className="sidebar-profile"><div className="avatar">{profile.name.split(" ").map((x) => x.charAt(0)).join("").slice(0,2)}</div><div style={{minWidth:0,flex:1}}><div style={{fontSize:13,fontWeight:800}}>{profile.name}</div><div className="muted" style={{fontSize:11,overflow:"hidden",textOverflow:"ellipsis"}}>{profile.branch}</div></div></div>
    </aside>
    <main className="main"><header className="topbar">
      <button className="btn icon-btn mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation menu"><Menu size={18}/></button>
      <button className="btn icon-btn" title="Toggle theme" aria-label="Toggle theme" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}</button>
      <NavLink to="/notifications" className="btn icon-btn" title="Notifications" aria-label="Notifications"><Bell size={17}/></NavLink>
      <button className="btn icon-btn" title="Logout" aria-label="Logout" onClick={() => { logout(); navigate("/login"); }}><LogOut size={17}/></button>
    </header><div className="content"><PageTransition>{children}</PageTransition></div></main>
  </div></>;
}
