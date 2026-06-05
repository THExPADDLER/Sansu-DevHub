const passport = require("passport");
const userModel = require("../models/user.model");
const GitHubStrategy = require('passport-github2').Strategy;

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    scope: ['user:email', 'repo']
},

async(accessToken,refreshToken,profile,done) => {
    try {
        
        const email = profile.emails && profile.emails.length > 0 ? profile.emails[0].value : `${profile.username}@github.com`;

        
        let user = await userModel.findOne({ $or: [{ githubId: profile.id }, { email: email }] });

        if (user) {
            
            user.githubId = profile.id;
            // Save the token for API calls later
            user.githubAccessToken = accessToken; 
            if (!user.profilePicture && profile.photos) {
                user.profilePicture = profile.photos[0].value;
            }
            await user.save();
            return done(null, user);
        }

        
        user = await userModel.create({
            name: profile.displayName || profile.username,
            email: email,
            githubId: profile.id,
            githubAccessToken: accessToken,
            profilePicture: profile.photos && profile.photos.length > 0 ? profile.photos[0].value : '',
        });

        return done(null, user);
    } catch (error) {
        return done(error, null);
    }
}
))