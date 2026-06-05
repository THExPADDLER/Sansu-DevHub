const express = require("express")
const authRoutes = require('./routes/auth.routes')
const app = express()
const cookieParser = require('cookie-parser')
const cors = require("cors")
const userRoutes = require('./routes/user.routes')
const projectRoutes = require('./routes/project.routes')
const blogRoutes = require('./routes/blog.routes')
const interactionRouter = require('./routes/interaction.routes')
const passport = require('passport');
require('./config/passport');

const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(passport.initialize());

app.get("/", (req, res) => {
    res.send("Hello")
})

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/projects", projectRoutes)
app.use("/api/blog", blogRoutes)
app.use("/api/interactions", interactionRouter)

module.exports = app;
