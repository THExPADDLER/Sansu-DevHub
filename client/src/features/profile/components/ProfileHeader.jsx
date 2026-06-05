import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Edit2, Code, User, Globe, Activity } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const ProfileHeader = ({ profileUser, isOwner, onEditClick }) => {
  return (
    <div className="motion-card relative overflow-hidden rounded-xl border border-slate-900/10 bg-white/78 shadow-2xl shadow-slate-900/10 backdrop-blur transition-colors duration-200 dark:border-white/10 dark:bg-[#091020]/84 dark:shadow-black/30">
      <div className="relative h-44 w-full overflow-hidden bg-slate-200 dark:bg-slate-950">
        {profileUser?.bannerImage ? (
          <img src={profileUser.bannerImage} alt="Banner" className="w-full h-full object-cover" />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(120deg,#0f172a,#0f766e,#f59e0b)]" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
        <div className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold uppercase text-white backdrop-blur sm:flex">
          <Activity size={14} /> developer signal active
        </div>
      </div>

      <div className="relative px-6 pb-6 pt-0">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 mb-4 gap-4">
          <Avatar className="h-28 w-28 border-4 border-white shadow-xl ring-4 ring-teal-400/20 dark:border-[#091020]">
            <AvatarImage src={profileUser?.profilePicture} />
            <AvatarFallback className="text-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
              {profileUser?.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>

          {isOwner && (
            <Button onClick={onEditClick} variant="outline" className="gap-1.5 self-start sm:self-auto dark:border-slate-700 dark:text-slate-200">
              <Edit2 size={16} /> Edit Profile
            </Button>
          )}
        </div>

        {/* User Info & Socials */}
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-3xl font-black text-slate-950 dark:text-white">{profileUser?.name}</h2>
              <p className="text-sm text-muted-foreground dark:text-slate-400">{profileUser?.email}</p>
            </div>
            
            {profileUser?.socialLinks && (
              <div className="flex items-center gap-2">
                {profileUser.socialLinks.github && (
                  <a href={profileUser.socialLinks.github} target="_blank" rel="noreferrer" className="p-2 border dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary dark:hover:border-primary transition-all">
                    <FaGithub size={18} />
                  </a>
                )}
                {profileUser.socialLinks.linkedin && (
                  <a href={profileUser.socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-2 border dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary dark:hover:border-primary transition-all">
                    <FaLinkedin size={18} />
                  </a>
                )}
                {profileUser.socialLinks.twitter && (
                  <a href={profileUser.socialLinks.twitter} target="_blank" rel="noreferrer" className="p-2 border dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary dark:hover:border-primary transition-all">
                    <FaXTwitter size={18} />
                  </a>
                )}
                {profileUser.socialLinks.portfolio && (
                  <a href={profileUser.socialLinks.portfolio} target="_blank" rel="noreferrer" className="p-2 border dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary dark:hover:border-primary transition-all">
                    <Globe size={18} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* About Me */}
          <div className="rounded-lg border border-slate-900/10 bg-slate-950/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h4 className="mb-2 flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
              <User size={15} /> About Me
            </h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
              {profileUser?.bio || "No bio added yet. Click Edit Profile to tell the world about your journey!"}
            </p>
          </div>

          {/* Skills */}
          <div className="rounded-lg border border-slate-900/10 bg-slate-950/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h4 className="mb-3 flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
              <Code size={15} /> Skills & Core Tech
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {profileUser?.skills?.length > 0 ? (
                profileUser.skills.map((skill, idx) => (
                  <span key={idx} className="rounded-md border border-teal-500/15 bg-teal-500/10 px-2.5 py-1 text-xs font-bold text-teal-700 dark:text-teal-200">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-xs text-muted-foreground italic">No skills listed yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
