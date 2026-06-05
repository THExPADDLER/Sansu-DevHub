import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../api/axios";
import toast from "react-hot-toast";

const fetchProjectsFeed = async ({ queryKey }) => {
  const [_, searchQuery, techFilter] = queryKey;
  let url = "/projects/feed";
  const params = [];
  
  if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
  if (techFilter) params.push(`tech=${encodeURIComponent(techFilter)}`);
  
  if (params.length > 0) {
    url += `?${params.join("&")}`;
  }
  
  const { data } = await api.get(url);
  return data;
};

export const useProjectsFeed = () => {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [techFilter, setTechFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [debouncedTech, setDebouncedTech] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setDebouncedTech(techFilter);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchQuery, techFilter]);

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projectsFeed", debouncedSearch, debouncedTech],
    queryFn: fetchProjectsFeed,
    placeholderData: (previousData) => previousData, 
    refetchInterval: 10000,
    refetchIntervalInBackground: true,
  });

  const { mutate: toggleLike } = useMutation({
    mutationFn: async (projectId) => {
      const { data } = await api.post("/interactions/like", { targetId: projectId, targetType: "Project" });
      return { projectId, ...data };
    },
    onMutate: async (projectId) => {
      await queryClient.cancelQueries({ queryKey: ["projectsFeed"] });

      const previousFeeds = queryClient.getQueriesData({ queryKey: ["projectsFeed"] });

      queryClient.setQueriesData({ queryKey: ["projectsFeed"] }, (oldProjects = []) =>
        oldProjects.map((project) => {
          if (project._id !== projectId) return project;

          const likedByMe = !project.likedByMe;
          const currentCount = project.likesCount || 0;

          return {
            ...project,
            likedByMe,
            likesCount: Math.max(0, currentCount + (likedByMe ? 1 : -1)),
          };
        })
      );

      return { previousFeeds };
    },
    onSuccess: (data) => {
      if(data.isLiked) {
         toast.success("Project liked! ");
      }
    },
    onError: (error, _projectId, context) => {
      context?.previousFeeds?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });

      toast.error(error.response?.data?.message || "Please login to like projects");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projectsFeed"] });
    },
  });

  return {
    searchQuery,
    setSearchQuery,
    techFilter,
    setTechFilter,
    projects,
    isLoading,
    toggleLike 
  };
};
