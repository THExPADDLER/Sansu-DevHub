import { Card } from "@/components/ui/card";
import { FolderGit2, ExternalLink, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";

const DevHubProjectsTab = ({ projects = [] }) => {

  if (!projects || projects.length === 0) {
    return (
      <div className="glass-panel rounded-xl border-dashed py-12 text-center">
        <FolderGit2 className="mx-auto text-slate-400 mb-3" size={36} />
        <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200">No published projects yet</h4>
        <p className="text-sm text-slate-500 mt-1">All projects published on DevHub will appear here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 animate-in fade-in-50 slide-in-from-bottom-3 duration-300 md:grid-cols-2">
      {projects.map((project) => {

        const tags = Array.isArray(project.techStack)
          ? project.techStack
          : JSON.parse(project.techStack || "[]");

        return (
          <Card key={project._id} className="motion-card flex h-full flex-col overflow-hidden rounded-xl border border-slate-900/10 bg-white/75 shadow-xl shadow-slate-900/5 hover:border-teal-400/60 dark:border-white/10 dark:bg-[#091020]/82">

            {/* Thumbnail Box with Hover Zoom Effect */}
            <Link to={`/project/${project._id}`} className="block overflow-hidden">
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <FolderGit2 size={40} />
                  </div>
                )}
              </div>
            </Link>

            {/* Project Content details */}
            <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 group-hover:text-primary transition-colors duration-200 line-clamp-1">
                  {project.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Badges and Links */}
              <div className="space-y-3 pt-2">
                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 max-h-16 overflow-hidden">
                  {tags.map((tech, idx) => (
                    <span key={idx} className="rounded border border-teal-500/10 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 dark:text-teal-200">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Links layout */}
                <div className="flex items-center justify-end gap-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-xs font-semibold">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors"
                    >
                      <FaGithub size={14} /> Repository
                    </a>
                  )}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 font-bold  text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors"
                    >
                      <Globe size={14} /> Live Demo <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default DevHubProjectsTab;
