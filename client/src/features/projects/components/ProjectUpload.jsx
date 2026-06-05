import { useProjectUpload } from "../hooks/useProjectUpload";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X, Code2, ImageIcon, FolderPlus, Edit3, Loader2, Wand2 } from "lucide-react";
import { FaGithub } from 'react-icons/fa';
import GithubImportModal from "./GithubImportModal"; 

const ProjectUpload = () => {
  const {
    title, setTitle,
    description, setDescription,
    githubLink, setGithubLink,
    liveLink, setLiveLink,
    imagePreview, handleImageChange, handleClearImage,
    techInput, setTechInput,
    techStack, handleKeyDown, removeTag,
    handleSubmit, isPending,
    isEditMode, isLoadingProject,
    isGithubModalOpen, setIsGithubModalOpen,
    githubRepos, isLoadingRepos, handleImportRepo
  } = useProjectUpload();

  if (isLoadingProject) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-3xl py-4">
      
      {/* Refactored GitHub Import Modal Wrapper Component */}
      <GithubImportModal 
        isOpen={isGithubModalOpen}
        onClose={() => setIsGithubModalOpen(false)}
        githubRepos={githubRepos}
        isLoadingRepos={isLoadingRepos}
        handleImportRepo={handleImportRepo}
      />

      {/* Main Form UI Layout */}
      <Card className="motion-card relative overflow-hidden rounded-xl border border-slate-900/10 bg-white/78 py-5 shadow-2xl shadow-slate-900/10 backdrop-blur transition-colors duration-200 dark:border-white/10 dark:bg-[#091020]/84 dark:shadow-black/30">
        <CardHeader className="pb-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase text-teal-700 dark:text-teal-200">
                <Wand2 size={14} /> automated project composer
              </div>
              <CardTitle className="flex items-center gap-2 text-3xl font-black text-slate-950 dark:text-white">
                {isEditMode ? <Edit3 className="text-primary" /> : <FolderPlus className="text-primary" />} 
                {isEditMode ? "Edit Your Project" : "Showcase Your Project"}
              </CardTitle>
              <CardDescription className="dark:text-slate-400 mt-1">
                {isEditMode ? "Update details to keep your portfolio fresh." : "Share your hard work with the developer community."}
              </CardDescription>
            </div>
            
            {!isEditMode && (
              <Button 
                type="button" 
                onClick={() => setIsGithubModalOpen(true)}
                className="flex items-center gap-2 border-0 bg-slate-950 text-white shadow-lg shadow-teal-500/15 transition-transform hover:bg-slate-800 active:scale-95 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <FaGithub size={18} />
                Import from Github
              </Button>
            )}
          </div>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            {/* Project Title */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Project Title *</label>
              <Input
                placeholder="e.g. DevHub Platform"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-11 rounded-lg border-slate-900/10 bg-white/75 text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Description *</label>
              <Textarea
                placeholder="What does your project do? What problem does it solve?"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="resize-none rounded-lg border-slate-900/10 bg-white/75 text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              />
            </div>

            {/* Links Group */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <FaGithub className="text-slate-500" /> GitHub Repository
                </label>
                <Input
                  type="url"
                  placeholder="https://github.com/..."
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                  className="h-11 rounded-lg border-slate-900/10 bg-white/75 text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Live Demo Link</label>
                <Input
                  type="url"
                  placeholder="https://..."
                  value={liveLink}
                  onChange={(e) => setLiveLink(e.target.value)}
                  className="h-11 rounded-lg border-slate-900/10 bg-white/75 text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Tech Stack Array UI */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <Code2 size={16} /> Tech Stack * <span className="text-xs font-normal text-muted-foreground">(Press Enter or Comma to add)</span>
              </label>
              <Input
                placeholder="React, Node.js, Tailwind..."
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-11 rounded-lg border-slate-900/10 bg-white/75 text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              />
              {techStack.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2 rounded-lg border border-slate-900/10 bg-slate-950/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  {techStack.map((tech, idx) => (
                    <span key={idx} className="flex items-center gap-1.5 rounded-md border border-teal-500/15 bg-teal-500/10 px-3 py-1.5 text-xs font-bold text-teal-700 dark:text-teal-200">
                      {tech}
                      <button type="button" onClick={() => removeTag(tech)} className="hover:text-destructive transition-colors focus:outline-none">
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Custom File Upload Uploader UI with Live Preview */}
            <div className="space-y-2 pt-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <ImageIcon size={16} /> Project Cover Thumbnail {isEditMode ? "" : "*"}
              </label>
              
              <div className="group mb-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-900/10 bg-white/50 p-4 text-center transition-all duration-300 hover:border-teal-400/60 dark:border-white/10 dark:bg-white/[0.03]">
                {imagePreview ? (
                  <div className="relative w-full h-56 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
                    <img src={imagePreview} alt="Upload preview" className="w-full h-full object-cover" />
                    <button 
                      type="button" 
                      onClick={handleClearImage} 
                      className="absolute top-3 right-3 p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-full transition-colors shadow-md backdrop-blur-sm"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer py-10 w-full flex flex-col items-center justify-center">
                    <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full mb-3 group-hover:scale-105 group-hover:bg-primary/10 transition-all duration-300">
                      <ImageIcon size={32} className="text-slate-400 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Click to upload new cover image</span>
                    <span className="text-xs text-muted-foreground dark:text-slate-500 mt-1.5">Supports PNG, JPG, JPEG, WEBP (Max 5MB)</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange} 
                      className="hidden" 
                    />
                  </label>
                )}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end gap-3 rounded-b-xl border-t border-slate-900/10 bg-slate-950/[0.03] pt-5 dark:border-white/10 dark:bg-white/[0.03]">
            <Button type="submit" disabled={isPending} className="w-full md:w-auto px-8 h-11 font-semibold shadow-sm">
              {isPending 
                ? (
                  <><Loader2 className="animate-spin mr-2" size={16}/> {isEditMode ? "Saving Changes..." : "Publishing..."}</>
                ) 
                : (isEditMode ? "Save Changes" : "Publish Project")}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default ProjectUpload;
