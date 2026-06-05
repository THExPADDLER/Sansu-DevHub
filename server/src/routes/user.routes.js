
const express = require("express");
const { updateProfile, getMe, getDeveloperById, getAllDevelopers, getMyGithubRepos, getDeveloperGithubRepos } = require("../controllers/user.controller");
const { protect } = require('../middleware/auth.middleware');
const { upload } = require("../services/imageKit.service");

const router = express.Router();

// Un-Protected routes
router.get("/profile/:id", getDeveloperById);
router.get("/", getAllDevelopers)
router.get('/:id/github-repos', getDeveloperGithubRepos);

// Protected routes
router.use(protect);
router.get("/me", getMe);
router.patch("/update", upload.fields([
    { name: 'profilePicture', maxCount: 1 },
    { name: 'bannerImage', maxCount: 1 }
]), updateProfile);

router.get("/my-github-repos",getMyGithubRepos)


module.exports = router;