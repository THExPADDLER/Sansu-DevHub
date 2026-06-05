import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../api/axios";
import { toast } from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../../../context/auth-context";

const fetchMyProjects = async () => {
  const { data } = await api.get("/projects"); 
  return data;
};

export const useMyProjects = () => {
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext); 

  // Fetch Projects Query
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["myProjects", user?._id], 
    queryFn: fetchMyProjects,
    enabled: !!user, 
    staleTime: 0 
  });

  const { mutate: deleteProject, isPending: isDeleting } = useMutation({
    mutationFn: (id) => api.delete(`/projects/${id}`),
    onSuccess: () => {
      toast.success("Project moved to trash! 🗑️");
      queryClient.invalidateQueries(["myProjects"]); 
      queryClient.invalidateQueries(["projectsFeed"]); 
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete project");
    }
  });

  return {
    projects,
    isLoading,
    deleteProject,
    isDeleting
  };
};