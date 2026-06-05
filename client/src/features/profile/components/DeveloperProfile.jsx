import { useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../../../context/auth-context";
import { useProfile } from "../hooks/useProfile";
import { Loader2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

// Sub-components Imports
import ProfileHeader from "./ProfileHeader";
import DevHubProjectsTab from "./DevHubProjectsTab";
import GithubReposTab from "./GithubReposTab";
import ProfileEditModal from "./ProfileEditModal";

const DeveloperProfile = () => {
  const { id: userId } = useParams();
  const { user: loggedInUser } = useContext(AuthContext);

  const hookProps = useProfile(userId, loggedInUser?._id);
  const { 
    profileUser, isLoading, isOwner, showModal, setShowModal, modalType, setModalType,
    activeTab, setActiveTab, githubRepos, isLoadingRepos, isGithubError
  } = hookProps;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  const triggerEditModal = () => {
    setModalType({
      title: "Edit Profile Settings",
      desc: "Modify your professional presence and update portfolio configurations."
    });
    setShowModal(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      <ProfileEditModal 
        isOpen={showModal} 
        setIsOpen={setShowModal} 
        hookProps={hookProps} 
        title={modalType.title}
        description={modalType.desc}
      />

      {/* 1. Split Profile Info Card */}
      <ProfileHeader 
        profileUser={profileUser}
        isOwner={isOwner}
        onEditClick={triggerEditModal}
      />

      {/* 2. Tab Navigation Layout */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 px-2">
        <button
          onClick={() => setActiveTab("projects")}
          className={`pb-3 text-sm font-semibold transition-all relative ${
            activeTab === "projects" 
              ? "text-primary dark:text-white" 
              : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
          }`}
        >
          DevHub Projects
          {activeTab === "projects" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in duration-300" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("github")}
          className={`pb-3 text-sm font-semibold transition-all relative ${
            activeTab === "github" 
              ? "text-primary dark:text-white" 
              : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
          }`}
        >
          GitHub Repositories
          {activeTab === "github" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in duration-300" />
          )}
        </button>
      </div>

      {/* 3. Conditional Tab Content Switching Panel */}
      <div className="mt-4">
        {activeTab === "projects" ? (
          /* DevHub Uploaded Projects Component Panel */
          <DevHubProjectsTab projects={profileUser?.projects || []} />
        ) : (
          /* GitHub Showcase Component Panel */
          <div>
            {isLoadingRepos ? (
              <div className="flex flex-col items-center justify-center py-16 space-y-3">
                <Loader2 className="animate-spin text-primary" size={32} />
                <p className="text-sm font-medium text-slate-500">Syncing GitHub ecosystem...</p>
              </div>
            ) : isGithubError || githubRepos.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/40">
                <FaGithub className="mx-auto text-slate-400 mb-3" size={36} />
                <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200">GitHub Workspace Offline</h4>
                <p className="text-sm text-slate-500 mt-1">This user hasn't connected their GitHub account or repos are private.</p>
              </div>
            ) : (
              <GithubReposTab githubRepos={githubRepos} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeveloperProfile;
