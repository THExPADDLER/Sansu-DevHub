const express = require("express");
const { registerUser, loginUser, refresh, logoutUser, githubCallback } = require("../controllers/auth.controller");
let router = express.Router();
const passport = require('passport')

// const { protect } = require('../middleware/auth.middleware');

// // This is just for testing
// router.get('/me', protect, (req, res) => {
//     res.json(req.user);
// });

router
    .route("/register")
    .post(registerUser)


router
    .route("/login")
    .post(loginUser)

router
    .route("/refresh")
    .post(refresh)

router
    .route("/logout")
    .post(logoutUser)


router.get('/github', passport.authenticate('github', { session: false }));


router.get(
    '/github/callback',
    passport.authenticate('github', { failureRedirect: `${process.env.CLIENT_URL}/login`, session: false }),
    githubCallback
);

module.exports = router;