import { createElement, useContext } from "react";
import { Link, useLocation } from "react-router";
import { Compass, FolderGit2, PlusCircle, UserRound, Zap } from "lucide-react";
import { AuthContext } from "../../context/auth-context";

const dockItemClass =
  "group relative grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-slate-950/75 text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-slate-950 dark:bg-white/10 dark:hover:bg-white dark:hover:text-slate-950";

const CommandDock = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const items = [
    { to: "/", label: "Explore", icon: Compass },
    { to: "/upload", label: "Upload", icon: PlusCircle, protected: true },
    { to: "/my-projects", label: "My Projects", icon: FolderGit2, protected: true },
    { to: user ? `/profile/${user._id}` : "/login", label: user ? "Profile" : "Login", icon: UserRound },
  ].filter((item) => !item.protected || user);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/55 p-2 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <div className="hidden items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-300/10 px-3 py-2 text-xs font-black uppercase text-teal-100 sm:flex">
          <Zap size={14} />
          Command Dock
        </div>

        {items.map(({ to, label, icon }) => {
          const active = location.pathname === to;
          return (
            <Link key={label} to={to} className={`${dockItemClass} ${active ? "ring-2 ring-teal-300/70" : ""}`} title={label}>
              {createElement(icon, { size: 18 })}
              <span className="pointer-events-none absolute bottom-14 scale-95 rounded-md border border-white/10 bg-slate-950 px-2 py-1 text-[10px] font-bold uppercase text-white opacity-0 shadow-xl transition-all group-hover:scale-100 group-hover:opacity-100">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CommandDock;
