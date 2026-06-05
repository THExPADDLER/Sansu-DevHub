import { Card } from "@/components/ui/card";
import { Star, GitFork, ExternalLink, Globe } from "lucide-react";

const GithubReposTab = ({ githubRepos = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in-50 slide-in-from-bottom-3 duration-300">
      {githubRepos.map((repo) => (
        <Card key={repo.id} className="motion-card flex flex-col justify-between rounded-xl border border-slate-900/10 bg-white/75 p-5 shadow-xl shadow-slate-900/5 transition-all dark:border-white/10 dark:bg-[#091020]/82">
          <div>
            <div className="flex justify-between items-start gap-2 mb-2">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">
                {repo.name}
              </h4>
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-1 rounded-md border border-amber-500/10 bg-amber-500/10 px-2 py-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                  <Star size={12} className="text-amber-500 fill-amber-500" /> {repo.stargazers_count || 0}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 h-10">
              {repo.description || "No description provided for this repository."}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-3">
              {repo.language && (
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-500"></span> {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <GitFork size={12} /> Git
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors"
              >
                Code <ExternalLink size={12} />
              </a>
              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 font-bold  text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors"
                >
                  Live <Globe size={12} />
                </a>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default GithubReposTab;
