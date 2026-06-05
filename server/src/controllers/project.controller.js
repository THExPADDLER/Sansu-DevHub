const Project = require('../models/project.model');
const User = require('../models/user.model');
const Interaction = require('../models/interaction.model');
const tokenService = require('../services/token.service');
const { uploadToImageKit } = require('../services/imageKit.service');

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

const attachProjectStats = async (projects, userId) => {
    const projectIds = projects.map(project => project._id);

    if (projectIds.length === 0) return projects;

    const stats = await Interaction.aggregate([
        { $match: { targetId: { $in: projectIds }, targetType: 'Project' } },
        {
            $group: {
                _id: { targetId: '$targetId', type: '$type' },
                count: { $sum: 1 }
            }
        }
    ]);

    const likedProjectIds = userId
        ? await Interaction.find({
            user: userId,
            targetId: { $in: projectIds },
            targetType: 'Project',
            type: 'like'
        }).distinct('targetId')
        : [];

    const likedSet = new Set(likedProjectIds.map(id => id.toString()));
    const statsMap = stats.reduce((map, item) => {
        const targetId = item._id.targetId.toString();
        const type = item._id.type;

        if (!map[targetId]) {
            map[targetId] = { likesCount: 0, commentsCount: 0 };
        }

        if (type === 'like') map[targetId].likesCount = item.count;
        if (type === 'comment') map[targetId].commentsCount = item.count;

        return map;
    }, {});

    return projects.map(project => {
        const objectProject = project.toObject ? project.toObject() : project;
        const projectStats = statsMap[objectProject._id.toString()] || { likesCount: 0, commentsCount: 0 };

        return {
            ...objectProject,
            ...projectStats,
            likedByMe: likedSet.has(objectProject._id.toString())
        };
    });
};

const createProject = async (req, res) => {
    try {
        if (req.body.techStack) {
            req.body.techStack = JSON.parse(req.body.techStack);
        }

        const { title, description, techStack, githubLink, liveLink } = req.body;
        let thumbnailUrl = req.body.thumbnail || null;

        if (req.file) {
            const fileName = `${Date.now()}_${req.file.originalname}`;
            try {
                thumbnailUrl = await uploadToImageKit(req.file.buffer, fileName);
            } catch (err) {
                console.error('Image upload error:', err);
                return res.status(500).json({ message: 'Thumbnail upload failed' });
            }
        }

        const project = await Project.create({
            owner: req.user.id,
            title,
            description,
            thumbnail: thumbnailUrl,
            techStack,
            githubLink,
            liveLink
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({ owner: req.user.id }).sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        await project.deleteOne();
        res.json({ message: "Project removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        // Authorization check
        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        // 1. Data parsing 
        if (req.body.techStack) {
            req.body.techStack = JSON.parse(req.body.techStack);
        }

        const { title, description, techStack, githubLink, liveLink } = req.body;
        

        let updateData = {
            title,
            description,
            techStack,
            githubLink,
            liveLink
        };

        if (req.file) {
            const fileName = `${Date.now()}_${req.file.originalname}`;
            try {
                const thumbnailUrl = await uploadToImageKit(req.file.buffer, fileName);
                updateData.thumbnail = thumbnailUrl;
            } catch (err) {
                console.error('Image update error:', err);
                return res.status(500).json({ message: 'Thumbnail update failed' });
            }
        }

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            updateData,
            { returnDocument: 'after', runValidators: true }
        );

        res.json(updatedProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
 
const getAllProjects = async (req, res) => {
    try {
        const { search, tech } = req.query;
        let query = {};
        const userId = getRequestUserId(req);

        if (search) {
            const matchingUsers = await User.find({
                name: { $regex: search, $options: "i" }
            }).select('_id').lean();

            const userIds = matchingUsers.map(user => user._id);

            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { owner: { $in: userIds } }
            ];
        }

        if (tech) {
            query.techStack = { $in: [new RegExp(tech, 'i')] };
        }

        const projects = await Project.find(query)
            .populate("owner", "name profilePicture")
            .sort({ createdAt: -1 });

        res.json(await attachProjectStats(projects, userId));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getProjectById = async (req, res) => {
    try {
        const userId = getRequestUserId(req);
        const project = await Project.findById(req.params.id)
            .populate("owner", "name profilePicture email bio skills"); 

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const [projectWithStats] = await attachProjectStats([project], userId);
        res.json(projectWithStats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProject,
    getMyProjects,
    deleteProject,
    updateProject,
    getAllProjects,
    getProjectById 
};
