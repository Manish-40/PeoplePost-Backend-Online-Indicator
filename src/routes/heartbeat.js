const express = require("express");
const { client } = require("../config/redis");

const heartbeat = express.Router();


heartbeat.post("/heartbeat/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        console.log("post: ", userId);
        
        // Use the exported client here
        await client.set(`user:online:${userId}`, '1', {
            EX: 25 // Set expiry for 25 seconds
        });
        res.sendStatus(200);
    } catch (err) {
        console.log(err)
        res.status(500).send("Redis error");
    }
});


/**
 * STATUS CHECK ROUTE
 * Frontend calls this to check if a specific friend/user is online
 */
heartbeat.get('/heartbeat/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        console.log(userId);
        const exists = await client.exists(`user:online:${userId}`);
        console.log("userId: ", exists);
        res.json({ online: exists === 1 });
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: 'Server error' });
    }
});
module.exports = heartbeat;