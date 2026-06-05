import { useContext } from "react";
import { AuthContext } from "../../../context/auth-context";
import { useProjectsFeed } from "../hooks/useProjectsFeed";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Terminal, ExternalLink, Eye, Heart, MessageSquare, Activity, Layers3, Zap, RadioTower, Sparkles, Wand2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";
import toast from "react-hot-toast";

const ProjectFeed = () => {
  const {user} = useContext(AuthContext)

  const {
    searchQuery,
    setSearchQuery,
    techFilter,
    setTechFilter,
    projects,
    isLoading,
    toggleLike
  } = useProjectsFeed();

  const totalLikes = projects.reduce((sum, project) => sum + (project.likesCount || 0), 0);
  const totalComments = projects.reduce((sum, project) => sum + (project.commentsCount || 0), 0);
  const techList = [...new Set(projects.flatMap((project) => project.techStack || []))];
  const uniqueTech = techList.length;
  const hotStacks = techList.slice(0, 8);
  const activityItems = projects.slice(0, 8).map((project) => ({
    id: project._id,
    text: `${project.title} synced by ${project.owner?.name || "developer"}`,
    meta: `${project.likesCount || 0} likes / ${project.commentsCount || 0} threads`,
  }));

  const handleLikeToggle = (projectId) => {
    if (!user) {
      return toast.error("Please login/signup to like projects!");
    }

    toggleLike(projectId);
  };

  return (
    <div className="space-y-7">
      <section className="glass-panel scanline rounded-xl p-5 md:p-6">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase text-teal-700 dark:text-teal-200">
              <Activity size={14} />
              live discovery console
            </div>
            <div className="space-y-2">
              <h1 className="max-w-3xl text-3xl font-black leading-tight text-slate-950 dark:text-white md:text-5xl">
                Explore projects as a moving developer network
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                The feed auto-refreshes activity, tracks reactions, and keeps the project graph alive while you browse.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
              <Layers3 className="mb-2 text-teal-600 dark:text-teal-300" size={18} />
              <div className="text-2xl font-black">{projects.length}</div>
              <div className="text-[11px] uppercase text-slate-500 dark:text-slate-400">projects</div>
            </div>
            <div className="rounded-lg border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
              <Heart className="mb-2 text-rose-500" size={18} />
              <div className="text-2xl font-black">{totalLikes}</div>
              <div className="text-[11px] uppercase text-slate-500 dark:text-slate-400">likes</div>
            </div>
            <div className="rounded-lg border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
              <MessageSquare className="mb-2 text-sky-500" size={18} />
              <div className="text-2xl font-black">{totalComments}</div>
              <div className="text-[11px] uppercase text-slate-500 dark:text-slate-400">threads</div>
            </div>
            <div className="rounded-lg border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
              <Zap className="mb-2 text-amber-500" size={18} />
              <div className="text-2xl font-black">{uniqueTech}</div>
              <div className="text-[11px] uppercase text-slate-500 dark:text-slate-400">stacks</div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_320px]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search projects or developers..."
              className="h-11 rounded-lg border-slate-900/10 bg-white/75 pl-10 text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:ring-teal-400/40 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="relative">
            <Terminal className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Filter by tech stack..."
              className="h-11 rounded-lg border-slate-900/10 bg-white/75 pl-10 text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:ring-amber-400/40 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-900/10 bg-white/60 px-2.5 py-1 text-[11px] font-black uppercase text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <Wand2 size={12} /> auto filters
          </span>
          {hotStacks.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setTechFilter(techFilter === tech ? "" : tech)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-black uppercase transition-all hover:-translate-y-0.5 ${
                techFilter === tech
                  ? "border-teal-400 bg-teal-400 text-slate-950 shadow-lg shadow-teal-400/20"
                  : "border-slate-900/10 bg-white/55 text-slate-600 hover:border-teal-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </section>

      {activityItems.length > 0 && (
        <section className="overflow-hidden rounded-xl border border-slate-900/10 bg-slate-950 text-white shadow-2xl shadow-slate-900/15 dark:border-white/10">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <RadioTower className="text-teal-300" size={18} />
            <span className="text-xs font-black uppercase text-teal-100">Live activity relay</span>
            <span className="ml-auto rounded-md border border-amber-300/20 bg-amber-300/10 px-2 py-1 text-[10px] font-black uppercase text-amber-100">
              automated
            </span>
          </div>
          <div className="relative overflow-hidden py-3">
            <div className="activity-marquee flex min-w-max gap-3">
              {[...activityItems, ...activityItems].map((item, index) => (
                <Link
                  key={`${item.id}-${index}`}
                  to={`/project/${item.id}`}
                  className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/7 px-4 py-3 text-sm transition-colors hover:bg-white/12"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-teal-300 text-slate-950">
                    <Sparkles size={15} />
                  </span>
                  <span className="font-bold">{item.text}</span>
                  <span className="text-xs text-slate-400">{item.meta}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <Card key={n} className="h-85 animate-pulse rounded-xl border border-slate-900/10 bg-white/55 dark:border-white/10 dark:bg-white/5" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="glass-panel rounded-xl py-16 text-center">
          <p className="text-lg text-slate-600 dark:text-slate-300">No projects found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project._id} className="motion-card holo-card flex h-full flex-col overflow-hidden rounded-xl border border-slate-900/10 bg-white/75 p-2 shadow-xl shadow-slate-900/5 hover:border-teal-400/60 hover:shadow-teal-500/10 dark:border-white/10 dark:bg-[#091020]/82 dark:shadow-black/20 dark:hover:border-teal-300/50">


              <Link to={`/project/${project._id}`} className="block overflow-hidden">
                <CardHeader className="relative overflow-hidden rounded-lg border-b border-slate-900/10 p-0 dark:border-white/10">
                  <img
                    src={project.thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"}
                    alt={project.title}
                    className="h-52 w-full rounded-lg object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="rounded-md border border-white/20 bg-black/55 px-2 py-1 text-[10px] font-bold uppercase text-white backdrop-blur">
                      {project.techStack?.[0] || "Project"}
                    </span>
                    <span className="rounded-md border border-teal-300/30 bg-teal-400/20 px-2 py-1 text-[10px] font-bold uppercase text-white backdrop-blur">
                      synced
                    </span>
                  </div>
                </CardHeader>
              </Link>

              <CardContent className="flex-1 space-y-3 p-4">
                <CardTitle className="line-clamp-1 text-xl font-black text-slate-950 dark:text-white">
                  {project.title}
                </CardTitle>
                <p className="line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack?.map((tech, idx) => (
                    <span key={idx} className="rounded-md border border-slate-900/10 bg-slate-950/5 px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-white/7 dark:text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="mt-auto flex items-center justify-between rounded-lg border-t border-slate-900/10 bg-slate-950/[0.03] p-4 transition-colors duration-200 dark:border-white/10 dark:bg-white/[0.03]">
                <Link
                  to={`/profile/${project.owner?._id}`}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <Avatar className="h-7 w-7 border border-slate-200 dark:border-slate-700">
                    <AvatarImage src={project.owner?.profilePicture} />
                    <AvatarFallback className="dark:bg-slate-800 dark:text-slate-300 text-xs">
                      {project.owner?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="line-clamp-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                    {project.owner?.name}
                  </span>
                </Link>

                <div className="flex gap-1 items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Like Project"
                    onClick={() => handleLikeToggle(project._id)}
                    className={`h-8 gap-1 px-2 text-slate-600 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 ${project.likedByMe ? "text-red-500" : ""}`}
                  >
                    <Heart
                      size={16}
                      className={project.likedByMe ? "fill-red-500 text-red-500" : ""}
                    />
                    <span className="text-xs font-semibold">{project.likesCount || 0}</span>
                  </Button>

                  <Link to={`/project/${project._id}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      title="Open discussion"
                      className="h-8 gap-1 px-2 text-slate-600 hover:bg-sky-50 hover:text-sky-600 dark:text-slate-400 dark:hover:bg-sky-500/10"
                    >
                      <MessageSquare size={16} />
                      <span className="text-xs font-semibold">{project.commentsCount || 0}</span>
                    </Button>
                  </Link>

                  <Link to={`/project/${project._id}`}>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="View Full Details"
                      className="h-8 w-8 text-slate-600 dark:text-slate-400 hover:text-primary hover:bg-primary/10"
                    >
                      <Eye size={16} />
                    </Button>
                  </Link>

                  {/* GitHub Repo */}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer">
                      <Button variant="ghost" size="icon" title="View Source Code" className="h-8 w-8 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800">
                        <FaGithub size={16} />
                      </Button>
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer">
                      <Button variant="ghost" size="icon" title="Visit Live App" className="h-8 w-8 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800">
                        <ExternalLink size={16} />
                      </Button>
                    </a>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectFeed;
