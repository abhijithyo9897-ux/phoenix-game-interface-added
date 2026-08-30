/**
 * High-concurrency Node.js WebSocket Gateway for sub-second Council voting, 
 * Rite Track synchronization, and Grid action broadcasts.
 */
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
});

const PORT = process.env.PORT || 4000;

// Global Match State in Memory for Sub-second Broadcasts
const activeMatches = new Map();

io.on('connection', (socket) => {
    console.log(`[WebSocket] Client connected: ${socket.id}`);

    // Join Match Room
    socket.on('join_match', ({ matchId, playerId }) => {
        socket.join(matchId);
        console.log(`[WebSocket] Player ${playerId} joined match ${matchId}`);
        socket.emit('match_joined', { status: 'SUCCESS', matchId });
    });

    // Sub-Second Council Voting Broadcast
    socket.on('council_vote_cast', ({ matchId, playerId, voteChoice, weight }) => {
        console.log(`[Council] Vote received from ${playerId}: ${voteChoice} (Weight: ${weight})`);
        io.to(matchId).emit('council_vote_update', { playerId, voteChoice, weight });
    });

    // Grid Action Broadcast
    socket.on('grid_tile_placed', ({ matchId, playerId, tileData }) => {
        io.to(matchId).emit('grid_tile_broadcast', { playerId, tileData });
    });

    // Rite Track Advance Broadcast
    socket.on('rite_track_advance', ({ matchId, castRoll, newWaypoint }) => {
        io.to(matchId).emit('rite_track_update', { castRoll, newWaypoint });
    });

    socket.on('disconnect', () => {
        console.log(`[WebSocket] Client disconnected: ${socket.id}`);
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'ONLINE', engine: 'Omni Board WebSocket Gateway v1.0.0' });
});

server.listen(PORT, () => {
    console.log(`[RealTime Engine] Running on port ${PORT}`);
});
