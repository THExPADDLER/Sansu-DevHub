import { useState } from "react";
import { Input } from "@/components/ui/input";
import { X, Loader2, GitFork, Star, Search } from "lucide-react";
import { FaGithub } from 'react-icons/fa';

const GithubImportModal = ({ 
  isOpen, 
  onClose, 
  githubRepos, 
  isLoadingRepos, 
  handleImportRepo 
}) => {
  const [searchRepo, setSearchRepo] = useState("");

  if (!isOpen) return null;

  const filteredRepos = githubRepos.filter(repo => 
    repo.name.toLowerCase().includes(searchRepo.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-950 rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <FaGithub size={22} className="text-slate-800 dark:text-slate-200" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">Select Repository</h3>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          >
            <X size={18}/>
          </button>
        </div>

        {/* Modal Search Bar */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input 
              placeholder="Search your repositories..." 
              value={searchRepo}
              onChange={(e) => setSearchRepo(e.target.value)}
              className="pl-9 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus-visible:ring-primary/50"
            />
          </div>
        </div>

        <div className="p-4 overflow-y-auto flex-1 bg-slate-50 dark:bg-slate-950">
          {isLoadingRepos ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <Loader2 className="animate-spin text-primary" size={32} />
              <p className="text-sm font-medium text-slate-500">Fetching your repositories...</p>
            </div>
          ) : filteredRepos.length > 0 ? (
            <div className="space-y-3">
              {filteredRepos.map(repo => (
                <div 
                  key={repo.id} 
                  onClick={() => handleImportRepo(repo)} 
                  className="group p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:border-primary dark:hover:border-primary hover:shadow-md transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">
                      {repo.name}
                    </h4>
                    <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                      <Star size={12} /> {repo.stargazers_count || 0}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-500">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <GitFork size={14} /> GitHub
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 mb-3">
                <FaGithub size={20} className="text-slate-400" />
              </div>
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">No repositories found</h4>
              <p className="text-sm text-slate-500">{searchRepo ? "Try a different search term." : "Create a repo on GitHub to get started."}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GithubImportModal;