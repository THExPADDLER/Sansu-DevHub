import { useMyProjects } from "../hooks/useMyProjects";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Edit3, ExternalLink, Eye, FolderGit2, Activity } from "lucide-react";
import { Link } from "react-router";
import { FaGithub } from "react-icons/fa";

const MyProjects = () => {
    const { projects, isLoading, deleteProject, isDeleting } = useMyProjects();

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this project? This action cannot be undone.")) {
            deleteProject(id);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-8 pb-12">
            <div className="glass-panel flex flex-col items-start justify-between gap-4 rounded-xl p-6 md:flex-row md:items-center">
                <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase text-amber-700 dark:text-amber-200">
                        <Activity size={14} /> portfolio control room
                    </div>
                    <h1 className="flex items-center gap-2 text-3xl font-black text-slate-950 dark:text-white">
                        <FolderGit2 className="text-teal-600 dark:text-teal-300" size={28} /> My Creator Space
                    </h1>
                    <p className="text-muted-foreground dark:text-slate-400 mt-1">
                        Manage your deployed projects, update details, or clean up your portfolio.
                    </p>
                </div>
            </div>

            {projects.length === 0 ? (
                <div className="glass-panel rounded-xl border-dashed py-20 text-center">
                    <FolderGit2 size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">No Projects Found</h3>
                    <p className="text-muted-foreground dark:text-slate-400 mt-2 mb-6">You haven't uploaded any projects to your portfolio yet.</p>
                    <Link to="/upload">
                        <Button>Upload Your First Project</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Card key={project._id} className="motion-card flex h-full flex-col overflow-hidden rounded-xl border border-slate-900/10 bg-white/75 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#091020]/82">

                            <Link to={`/project/${project._id}`} className="block overflow-hidden relative group">
                                <CardHeader className="relative border-b border-slate-900/10 p-0 dark:border-white/10">
                                    <img
                                        src={project.thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"}
                                        alt={project.title}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Button variant="secondary" size="sm" className="gap-2">
                                            <Eye size={16} /> View Details
                                        </Button>
                                    </div>
                                </CardHeader>
                            </Link>

                            <CardContent className="flex-1 p-5 space-y-3">
                                <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-50 line-clamp-1">
                                    {project.title}
                                </CardTitle>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.techStack?.slice(0, 3).map((tech, idx) => (
                                        <span key={idx} className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs px-2 py-0.5 rounded font-medium border border-slate-200/50 dark:border-slate-700/50">
                                            {tech}
                                        </span>
                                    ))}
                                    {project.techStack?.length > 3 && (
                                        <span className="text-xs text-muted-foreground self-center">+{project.techStack.length - 3} more</span>
                                    )}
                                </div>
                            </CardContent>

                            {/* Action Board (Edit & Delete) */}
                            <CardFooter className="mt-auto flex items-center justify-between border-t border-slate-900/10 bg-slate-950/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.03]">

                                <div className="flex gap-2">
                                    <Link to={`/edit-project/${project._id}`}>
                                        <Button variant="outline" size="sm" className="gap-1.5 h-8 dark:border-slate-700 dark:text-slate-300">
                                            <Edit3 size={14} /> Edit
                                        </Button>
                                    </Link>
                                </div>

                                <div className="flex gap-2">
                                    
                                    {project.githubLink && (
                                        <a href={project.githubLink} target="_blank" rel="noreferrer">
                                            <Button variant="ghost" size="icon" title="View Source Code" className="h-8 w-8 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
                                                <FaGithub size={16} />
                                            </Button>
                                        </a>
                                    )}


                                    {project.liveLink && (
                                        <a href={project.liveLink} target="_blank" rel="noreferrer">
                                            <Button variant="ghost" size="icon" title="Live Preview" className="h-8 w-8 text-slate-600 dark:text-slate-400">
                                                <ExternalLink size={16} />
                                            </Button>
                                        </a>
                                    )}

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        title="Delete Project"
                                        disabled={isDeleting}
                                        onClick={() => handleDelete(project._id)}
                                        className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>

                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyProjects;
