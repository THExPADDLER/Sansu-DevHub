import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../../api/axios";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router";

const createProjectApi = async (formData) => {
  const { data } = await api.post("/projects", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

const updateProjectApi = async ({ id, formData }) => {
  const { data } = await api.put(`/projects/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

const fetchProjectForEdit = async (id) => {
  const { data } = await api.get(`/projects/${id}`);
  return data;
};

const fetchGithubReposApi = async () => {
  const { data } = await api.get("/users/my-github-repos");
  return data;
};

export const useProjectUpload = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id: projectId } = useParams(); 
  
  const isEditMode = !!projectId; 
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [liveLink, setLiveLink] = useState("");
  
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  
  const [techInput, setTechInput] = useState("");
  const [techStack, setTechStack] = useState([]);

  const [isGithubModalOpen, setIsGithubModalOpen] = useState(false);

  const { data: existingProject, isLoading: isLoadingProject } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => fetchProjectForEdit(projectId),
    enabled: isEditMode,
  });

  const { data: githubRepos = [], isLoading: isLoadingRepos } = useQuery({
    queryKey: ["githubRepos"],
    queryFn: fetchGithubReposApi,
    enabled: isGithubModalOpen,
  });

  useEffect(() => {
    if (isEditMode && existingProject) {
      setTitle(existingProject.title || "");
      setDescription(existingProject.description || "");
      setGithubLink(existingProject.githubLink || "");
      setLiveLink(existingProject.liveLink || "");
      setTechStack(existingProject.techStack || []);
      if (existingProject.thumbnail) {
        setImagePreview(existingProject.thumbnail);
      }
    }
  }, [existingProject, isEditMode]);

  const createMutation = useMutation({
    mutationFn: createProjectApi,
    onSuccess: () => {
      toast.success("Project published successfully! ");
      queryClient.invalidateQueries(["projectsFeed", "myProjects"]);
      navigate("/");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to upload project");
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateProjectApi,
    onSuccess: () => {
      toast.success("Project updated successfully! ");
      queryClient.invalidateQueries(["projectsFeed", "myProjects", "project", projectId]);
      navigate("/my-projects"); 
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update project");
    },
  });

  const handleImportRepo = (repo) => {
    const formattedTitle = repo.name.replace(/[-_]/g, " ");
    
    setTitle(formattedTitle);
    setDescription(repo.description || "");
    setGithubLink(repo.html_url || "");
    setLiveLink(repo.homepage || "");
    
    if (repo.language && !techStack.includes(repo.language)) {
      setTechStack((prev) => [...prev, repo.language]);
    }
    
    setIsGithubModalOpen(false);
    toast.success("Repo imported! Add a thumbnail to complete. ");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleClearImage = () => {
    setThumbnailFile(null);
    setImagePreview("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const trimmedValue = techInput.trim().replace(/,/g, "");
      if (trimmedValue && !techStack.includes(trimmedValue)) {
        setTechStack([...techStack, trimmedValue]);
        setTechInput("");
      }
    }
  };

  const removeTag = (tagToRemove) => {
    setTechStack(techStack.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (techStack.length === 0) {
      return toast.error("Please add at least one tech stack tag");
    }
    
    if (!isEditMode && !thumbnailFile && !imagePreview) {
      return toast.error("Project cover image is required");
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("githubLink", githubLink);
    formData.append("liveLink", liveLink);
    formData.append("techStack", JSON.stringify(techStack)); 
    
    if (thumbnailFile) {
      formData.append("thumbnail", thumbnailFile);
    }
    
    if (isEditMode) {
      updateMutation.mutate({ id: projectId, formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return {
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
  };
};