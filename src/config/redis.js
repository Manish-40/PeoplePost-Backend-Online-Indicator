const { createClient } = require('redis');

const client = createClient({
    url: process.env.REDIS_URL, 
    socket: {
        // This is critical for connecting from your laptop to Render
        tls: false,
        rejectUnauthorized: false 
    }
});

client.on('error', err => console.error('Redis Client Error', err));

async function connectRedis() {
    // Only connect if not already connected
    if (!client.isOpen) {
        await client.connect();
        console.log('✅ Connected to Redis on Render!');
    }
}

// Export BOTH the connection function and the client instance
module.exports = { connectRedis, client };