import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogOut, User, LayoutDashboard, PlusCircle, CodeXml, Sparkles } from "lucide-react";
import { AuthContext } from "../../context/auth-context";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout()
    navigate("/login")
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-900/10 bg-white/72 backdrop-blur-xl transition-colors duration-200 dark:border-white/10 dark:bg-[#050711]/72">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-3 font-black tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-slate-900/10 bg-slate-950 text-white shadow-lg shadow-teal-500/10 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 dark:border-white/10 dark:bg-white dark:text-slate-950">
            <CodeXml size={22} />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="text-lg text-slate-950 dark:text-white">DevHub</span>
            <span className="text-[10px] font-semibold uppercase text-teal-600 dark:text-teal-300">live project graph</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 rounded-lg border border-slate-900/10 bg-white/60 px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300 md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400"></span>
          </span>
          Auto-syncing project activity
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/upload">
                <Button variant="ghost" className="hidden gap-2 border border-slate-900/10 bg-white/60 shadow-sm hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 md:flex">
                  <PlusCircle size={18} /> Upload Project
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar className="h-9 w-9 border border-slate-900/10 ring-2 ring-teal-400/20 dark:border-white/10">
                    <AvatarImage src={user.profilePicture} />
                    <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-48 border border-slate-900/10 bg-white/95 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1020]/95">

                  <Link to={`/profile/${user._id}`}>
                    <DropdownMenuItem className="gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
                      <User size={16} /> Profile
                    </DropdownMenuItem>
                  </Link>

                  <Link to={`/my-projects`}>
                    <DropdownMenuItem className="gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
                      <LayoutDashboard size={16} /> My Projects
                    </DropdownMenuItem></Link>

                  <DropdownMenuItem onClick={handleLogout} className="gap-2 cursor-pointer text-destructive">
                    <LogOut size={16} /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>

              </DropdownMenu>
              <ThemeToggle />
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" className="hover:bg-white/70 dark:hover:bg-white/10">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="gap-2 bg-slate-950 text-white shadow-lg shadow-teal-500/15 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
                  <Sparkles size={16} /> Get Started
                </Button>
              </Link>
              <ThemeToggle />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
