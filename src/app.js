const express = require('express');
const app = express();
const cookieparser = require("cookie-parser");
const cors = require("cors");
const http = require("http");
require('dotenv').config()

app.use(cors({
    origin: process.env.FRONTEND_ALLOWED_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
}));
app.use(express.json());
app.use(cookieparser());

const heartbeat = require("./routes/heartbeat");
const health = require("./routes/health");
const { connectRedis } = require('./config/redis');
app.use("/", heartbeat);
app.use("/", health);

const server = http.createServer(app);
// connectdb().
connectRedis().then(() => {
    console.log("redis connectivity established");
    server.listen(3001, () => {
        console.log("server is successfully listening on port 3001");
    });
})
    .catch((err) => {
        console.log(err)
        console.log("redis cannot be connected");
    });
