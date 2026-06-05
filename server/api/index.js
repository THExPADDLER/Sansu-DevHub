const app = require("../src/app");
const connectDB = require("../src/config/database");

let dbConnectionPromise;

const ensureDB = () => {
    if (!dbConnectionPromise) {
        dbConnectionPromise = connectDB();
    }
    return dbConnectionPromise;
};

module.exports = async (req, res) => {
    await ensureDB();
    return app(req, res);
};
