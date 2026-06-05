const axios = require('axios')
const User = require('../models/user.model');
const Project = require('../models/project.model');
const { uploadToImageKit } = require('../services/imageKit.service');

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDeveloperById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password").lean();
        if (!user) return res.status(404).json({ message: "Developer not found" });

        const projects = await Project.find({ owner: req.params.id }).sort({ createdAt: -1 });
        user.projects = projects

        res.json(user)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        if (req.body.skills) {
            req.body.skills = JSON.parse(req.body.skills);
        }
        if (req.body.socialLinks) {
            req.body.socialLinks = JSON.parse(req.body.socialLinks);
        }

        let updateData = { ...req.body };
        const userId = req.user.id;

        // Handle profile and banner image uploads
        // Profile Picture
        let profileFile = null;
        if (req.files && req.files['profilePicture'] && req.files['profilePicture'][0]) {
            profileFile = req.files['profilePicture'][0];
        } else if (req.file && req.file.fieldname === 'profilePicture') {
            profileFile = req.file;
        }
        if (profileFile) {
            try {
                const profileUrl = await uploadToImageKit(profileFile.buffer, `profile-${userId}`);
                updateData.profilePicture = profileUrl;
            } catch (err) {
                console.error('Profile Image upload error:', err);
                return res.status(500).json({ message: 'Profile picture upload failed' });
            }
        }

        // Banner Image
        let bannerFile = null;
        if (req.files && req.files['bannerImage'] && req.files['bannerImage'][0]) {
            bannerFile = req.files['bannerImage'][0];
        } else if (req.file && req.file.fieldname === 'bannerImage') {
            bannerFile = req.file;
        }
        if (bannerFile) {
            try {
                const bannerUrl = await uploadToImageKit(bannerFile.buffer, `banner-${userId}`);
                updateData.bannerImage = bannerUrl;
            } catch (err) {
                console.error('Banner Image upload error:', err);
                return res.status(500).json({ message: 'Banner image upload failed' });
            }
        }

        // Update user in DB
        const user = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { returnDocument: 'after', runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "Profile updated successfully", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllDevelopers = async (req, res) => {
    try {
        const { search, tech } = req.query;
        let query = {};

        // Search by name
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        if (tech) {
            query.skills = { $in: [new RegExp(tech, 'i')] };
        }

        const developers = await User.find(query)
            .select("-password")
            .sort({ createdAt: -1 });

        res.json(developers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMyGithubRepos = async (req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user || !user.githubAccessToken) {
            return res.status(400).json({ message: "GitHub account not connected or token missing." });
        }

        const response = await axios.get('https://api.github.com/user/repos?sort=updated&per_page=10', {
            headers: {
                Authorization: `Bearer ${user.githubAccessToken}`,
                Accept: 'application/vnd.github.v3+json'
            }
        });

        const repos = response.data.map(repo => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            html_url: repo.html_url,
            homepage: repo.homepage,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            updated_at: repo.updated_at
        }));

        res.json(repos);
    } catch (error) {
        console.error("GitHub Fetch Error:", error.response?.data || error.message);
        res.status(500).json({ message: "Failed to fetch repositories from GitHub" });
    }
};

const getDeveloperGithubRepos = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);


        if (!user || !user.githubAccessToken) {
            return res.status(404).json({ message: "GitHub account not connected or repositories unavailable." });
        }


        const response = await axios.get('https://api.github.com/user/repos?sort=updated&per_page=10', {
            headers: {
                Authorization: `Bearer ${user.githubAccessToken}`,
                Accept: 'application/vnd.github.v3+json'
            }
        });

        const repos = response.data.map(repo => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            html_url: repo.html_url,
            homepage: repo.homepage,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            updated_at: repo.updated_at
        }));

        res.json(repos);
    } catch (error) {
        console.error("GitHub Fetch Error:", error.response?.data || error.message);
        res.status(500).json({ message: "Failed to fetch repositories from GitHub" });
    }
};

module.exports = {
    updateProfile,
    getMe,
    getDeveloperById,
    getAllDevelopers,
    getMyGithubRepos,
    getDeveloperGithubRepos
};
