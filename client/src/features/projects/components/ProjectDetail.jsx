import { useState, useContext } from "react";
import { useParams, Link } from "react-router";
import { useProjectDetail } from "../hooks/useProjectDetail";
import { AuthContext } from "../../../context/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageSquare, ExternalLink, ArrowLeft, Send, Radar, Radio, Cpu } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import toast from "react-hot-toast";

const ProjectDetail = () => {
  const { id: projectId } = useParams();
  const { user } = useContext(AuthContext);
  const [newComment, setNewComment] = useState("");

  const {
    project,
    interactionData,
    isLoading,
    toggleLike,
    addComment,
    isLikePending,
    isCommentPending
  } = useProjectDetail(projectId, user);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!project) {
    return <div className="text-center py-12 dark:text-slate-400">Project not found.</div>;
  }

  const handleLikeToggle = () => {
    if(!user){
      return toast.error("Please login/signup to like the project!")
    }
    toggleLike()
  }


  const isLikedByMe = Boolean(interactionData?.likedByMe);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(newComment, {
      onSuccess: () => setNewComment("")
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <Link to="/" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-white/60 px-3 py-2 text-sm font-bold text-slate-600 backdrop-blur hover:text-teal-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-teal-300">
        <ArrowLeft size={16} /> Back to explore
      </Link>

      <Card className="motion-card overflow-hidden rounded-xl border border-slate-900/10 bg-white/78 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-white/10 dark:bg-[#091020]/84 dark:shadow-black/30">
        <div className="relative h-72 w-full overflow-hidden bg-slate-100 dark:bg-slate-950 md:h-[28rem]">
          <img 
            src={project.thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"} 
            alt={project.title} 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-teal-300/20 bg-teal-400/15 px-3 py-1 text-xs font-bold uppercase text-white backdrop-blur">
                <Radio size={14} /> live project node
              </div>
              <h1 className="text-3xl font-black text-white md:text-5xl">{project.title}</h1>
            </div>
            <div className="flex gap-2">
              <div className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white backdrop-blur">
                <div className="text-xl font-black">{interactionData?.likesCount || 0}</div>
                <div className="text-[10px] uppercase opacity-75">likes</div>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-white backdrop-blur">
                <div className="text-xl font-black">{interactionData?.commentsCount || 0}</div>
                <div className="text-[10px] uppercase opacity-75">comments</div>
              </div>
            </div>
          </div>
        </div>

        <CardContent className="space-y-6 p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-900/10 pb-5 dark:border-white/10 md:flex-row md:items-start">
            <div className="space-y-2">
              <Link to={`/profile/${project.owner?._id}`} className="inline-flex items-center gap-2 group">
                <Avatar className="h-6 w-6 border dark:border-slate-700 group-hover:border-primary transition-colors">
                  <AvatarImage src={project.owner?.profilePicture} />
                  <AvatarFallback className="text-[10px] dark:bg-slate-800 dark:text-slate-300">
                    {project.owner?.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                  {project.owner?.name}
                </span>
              </Link>
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
                <Radar size={14} /> Auto-refreshing interaction telemetry every 5 seconds
              </div>
            </div>

            <div className="flex items-center gap-2">
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  <Button variant="outline" size="sm" className="gap-1.5 dark:border-slate-700 dark:text-slate-200">
                    <FaGithub size={16} /> Repository
                  </Button>
                </a>
              )}
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  <Button size="sm" className="gap-1.5">
                    <ExternalLink size={16} /> Live Demo
                  </Button>
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
            <div className="space-y-2 rounded-lg border border-slate-900/10 bg-slate-950/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Cpu size={16} /> Project Overview
            </h3>
            <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {project.description}
            </p>
            </div>

          <div className="space-y-2 rounded-lg border border-slate-900/10 bg-slate-950/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stack Signal</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack?.map((tech, idx) => (
                <span key={idx} className="rounded-md border border-teal-500/15 bg-teal-500/10 px-2.5 py-1 text-xs font-bold text-teal-700 dark:text-teal-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          </div>

          <div className="flex items-center gap-4 border-t border-slate-900/10 pt-4 dark:border-white/10">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLikeToggle} 
              disabled={isLikePending}
              className={`gap-1.5 cursor-pointer hover:bg-transparent ${isLikedByMe ? "text-red-500 hover:text-red-600" : "text-slate-600 dark:text-slate-300 hover:text-red-500"}`}
            >
              <Heart size={18} className={isLikedByMe ? "fill-red-500 text-red-500" : ""} />
              <span className="font-semibold text-xs">{interactionData?.likesCount || 0} Likes</span>
            </Button>
            <div className="flex items-center gap-1.5 px-3 py-2 text-sm text-slate-600 dark:text-slate-300">
              <MessageSquare size={18} />
              <span className="font-semibold text-xs">{interactionData?.commentsCount || 0} Comments</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="glass-panel space-y-4 rounded-xl p-5">
        <h2 className="flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white">
          Discussion Board
        </h2>

        {user ? (
          <form onSubmit={handleCommentSubmit} className="flex items-start gap-3 rounded-lg border border-slate-900/10 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
            <Avatar className="h-8 w-8 border dark:border-slate-700">
              <AvatarImage src={user.profilePicture} />
              <AvatarFallback className="text-xs">{user.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="Share your feedback, report ideas or ask questions about this tech ecosystem..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={2}
                className="resize-none border-slate-900/10 bg-white/75 text-sm text-slate-900 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isCommentPending} size="sm" className="gap-1 px-4">
                  {isCommentPending ? "Posting..." : <>Post <Send size={12} /></>}
                </Button>
              </div>
            </div>
          </form>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-900/15 p-4 text-center text-sm dark:border-white/15 dark:text-slate-400">
            Please <Link to="/login" className="text-primary font-semibold underline">Login</Link> to participate in project discussions.
          </div>
        )}

        <div className="space-y-3">
          {interactionData?.comments?.length === 0 ? (
            <p className="text-sm text-muted-foreground dark:text-slate-500 italic pl-1">Be the first to share your thoughts on this ecosystem!</p>
          ) : (
            interactionData?.comments?.map((comment) => (
              <div key={comment._id} className="motion-card flex items-start gap-3 rounded-lg border border-slate-900/10 bg-white/70 p-4 transition-colors dark:border-white/10 dark:bg-white/5">
                <Link to={`/profile/${comment.user?._id}`}>
                  <Avatar className="h-8 w-8 border dark:border-slate-700">
                    <AvatarImage src={comment.user?.profilePicture} />
                    <AvatarFallback className="text-xs">{comment.user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Link>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <Link to={`/profile/${comment.user?._id}`} className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-primary transition-colors">
                      {comment.user?.name}
                    </Link>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {comment.commentText}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
