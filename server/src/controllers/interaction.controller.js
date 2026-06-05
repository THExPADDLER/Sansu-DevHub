const Interaction = require("../models/interaction.model");
const tokenService = require("../services/token.service");

const getRequestUserId = (req) => {
    try {
        const token = req.cookies?.accessToken;
        if (!token) return null;

        const decoded = tokenService.verifyToken(token, process.env.ACCESS_TOKEN_SECRET);
        return decoded?.id || null;
    } catch {
        return null;
    }
};

const toggleLike = async (req, res) => {
    try {
        const { targetId, targetType } = req.body;
        const userId = req.user.id;

        const existingLike = await Interaction.findOne({
            user: userId,
            targetId,
            targetType,
            type: 'like'
        });

        if (existingLike) {
            await existingLike.deleteOne();
            return res.json({ isLiked: false, message: "Unliked successfully" });
        }

        await Interaction.create({
            user: userId,
            targetId,
            targetType,
            type: 'like'
        });

        res.json({ isLiked: true, message: "Liked successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addComment = async (req, res) => {
    try {
        const { targetId, targetType, text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({ message: "Comment text cannot be empty" });
        }

        const comment = await Interaction.create({
            user: req.user.id,
            targetId,
            targetType,
            type: 'comment',
            commentText: text.trim()
        });

        const populatedComment = await comment.populate("user", "name profilePicture");

        res.status(201).json(populatedComment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getInteractions = async (req, res) => {
    try {
        const userId = getRequestUserId(req);
        const interactions = await Interaction.find({ targetId: req.params.id })
            .populate("user", "name profilePicture")
            .sort({ createdAt: -1 });

        const likes = interactions.filter(i => i.type === 'like');
        const comments = interactions.filter(i => i.type === 'comment');
        const likedByMe = userId
            ? likes.some(like => like.user?._id?.toString() === userId || like.user?.toString() === userId)
            : false;

        res.json({
            likes,
            comments,
            likesCount: likes.length,
            commentsCount: comments.length,
            likedByMe
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    toggleLike,
    addComment,
    getInteractions
};
