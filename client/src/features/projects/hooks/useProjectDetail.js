import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../api/axios";
import { toast } from "react-hot-toast";

// Fetch Core Project Details
const fetchProjectById = async (id) => {
    const { data } = await api.get(`/projects/${id}`);
    return data;
};

// Fetch Interactions (Likes and Comments)
const fetchInteractions = async (id) => {
    const { data } = await api.get(`/interactions/${id}`);
    return data;
};

export const useProjectDetail = (projectId, currentUser) => {
    const queryClient = useQueryClient();

    // 1. Core Project Query
    const { data: project, isLoading: isProjectLoading } = useQuery({
        queryKey: ["project", projectId],
        queryFn: () => fetchProjectById(projectId),
        enabled: !!projectId,
    });

    // 2. Interactions Query (Likes & Comments separate thread)
    const { data: interactionData, isLoading: isInteractionsLoading } = useQuery({
        queryKey: ["interactions", projectId],
        queryFn: () => fetchInteractions(projectId),
        enabled: !!projectId,
        refetchInterval: 5000,
        refetchIntervalInBackground: true,
    });

    // 3. Toggle Like Mutation
    const { mutate: toggleLike, isPending: isLikePending } = useMutation({
        mutationFn: async () => {
            const { data } = await api.post("/interactions/like", { targetId: projectId, targetType: "Project" });
            return data;
        },
        onMutate: async () => {
            await queryClient.cancelQueries({ queryKey: ["interactions", projectId] });

            const previousInteractions = queryClient.getQueryData(["interactions", projectId]);
            const previousProject = queryClient.getQueryData(["project", projectId]);

            queryClient.setQueryData(["interactions", projectId], (oldData = {}) => {
                const likedByMe = !oldData.likedByMe;
                const existingLikes = oldData.likes || [];
                const optimisticLike = {
                    _id: `optimistic-${projectId}`,
                    user: currentUser,
                    targetId: projectId,
                    targetType: "Project",
                    type: "like",
                };

                const likes = likedByMe
                    ? [optimisticLike, ...existingLikes]
                    : existingLikes.filter((like) => like.user?._id !== currentUser?._id && like.user !== currentUser?._id);

                return {
                    ...oldData,
                    likes,
                    likesCount: likes.length,
                    likedByMe,
                };
            });

            queryClient.setQueryData(["project", projectId], (oldProject) => {
                if (!oldProject) return oldProject;

                const likedByMe = !oldProject.likedByMe;
                const currentCount = oldProject.likesCount || 0;

                return {
                    ...oldProject,
                    likedByMe,
                    likesCount: Math.max(0, currentCount + (likedByMe ? 1 : -1)),
                };
            });

            return { previousInteractions, previousProject };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projectsFeed"] });
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Action failed");
        },
        onSettled: (_data, _error, _variables, context) => {
            if (_error && context) {
                queryClient.setQueryData(["interactions", projectId], context.previousInteractions);
                queryClient.setQueryData(["project", projectId], context.previousProject);
            }

            queryClient.invalidateQueries({ queryKey: ["interactions", projectId] });
            queryClient.invalidateQueries({ queryKey: ["project", projectId] });
        }
    });

    // 4. Add Comment Mutation
    const { mutate: addComment, isPending: isCommentPending } = useMutation({
        mutationFn: (commentText) => api.post("/interactions/comment", {
            targetId: projectId,
            targetType: "Project",
            text: commentText
        }),
        onSuccess: () => {
            toast.success("Comment posted! ");
            queryClient.invalidateQueries({ queryKey: ["interactions", projectId] });
            queryClient.invalidateQueries({ queryKey: ["project", projectId] });
            queryClient.invalidateQueries({ queryKey: ["projectsFeed"] });
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to post comment");
        }
    });

    return {
        project,
        interactionData,
        isLoading: isProjectLoading || isInteractionsLoading,
        toggleLike,
        isLikePending,
        addComment,
        isCommentPending
    };
};
