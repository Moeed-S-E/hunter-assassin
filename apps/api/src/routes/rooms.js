const express = require('express');
const router = express.Router();
const GameRoom = require('../models/GameRoom');
const { verifyToken } = require('../middleware/authMiddleware');
const { validateRoomCreation } = require('../middleware/validation');

const generateCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

// POST /api/v1/rooms - Create Room
router.post('/', verifyToken, validateRoomCreation, async (req, res) => {
  try {
    const defaultSettings = req.body.settings || {};
    const newRoom = new GameRoom({
      roomCode: generateCode(),
      hostId: req.user.uid,
      mode: req.body.mode || 'classic',
      settings: defaultSettings,
    });
    // Host automatically joins
    newRoom.players.push({ userId: req.user.uid, username: req.user.name || 'Host', role: null });
    await newRoom.save();
    res.json({ roomCode: newRoom.roomCode, room: newRoom });
  } catch (e) {
    res.status(500).json({ error: 'Failed to create room' });
  }
});

// POST /api/v1/rooms/:code/join - Join Room
router.post('/:code/join', verifyToken, async (req, res) => {
  try {
    const room = await GameRoom.findOne({ roomCode: req.params.code });
    if (!room) return res.status(404).json({ error: 'Room not found' });
    if (room.status !== 'waiting') return res.status(400).json({ error: 'Game already started' });
    if (room.players.length >= room.maxPlayers) return res.status(400).json({ error: 'Room full' });

    const alreadyJoined = room.players.find(p => p.userId.toString() === req.user.uid);
    if (!alreadyJoined) {
      room.players.push({ userId: req.user.uid, username: req.user.name || 'Player' });
      await room.save();
    }
    res.json({ room });
  } catch (e) {
    res.status(500).json({ error: 'Failed to join room' });
  }
});

// POST /api/v1/rooms/:code/start - Start Game (Assign Roles)
router.post('/:code/start', verifyToken, async (req, res) => {
  try {
    const room = await GameRoom.findOne({ roomCode: req.params.code });
    if (!room) return res.status(404).json({ error: 'Room not found' });
    if (room.hostId.toString() !== req.user.uid) return res.status(403).json({ error: 'Only host can start' });
    
    room.status = 'active';
    room.startedAt = new Date();
    room.currentRound = 1;

    // Basic strict Role Assignment (1 Assassin, 1 Hunter, rest Civilian)
    let pIds = [...room.players];
    // Shuffle
    pIds.sort(() => Math.random() - 0.5);
    
    pIds.forEach((p, index) => {
      if (index === 0) p.role = 'assassin';
      else if (index === 1) p.role = 'hunter';
      else p.role = 'civilian';
    });

    room.players = pIds;
    await room.save();
    
    // NOTE: Realtime socket logic will broadcast start when it detects DB changes (handled via Socket module)
    res.json({ room });
  } catch (e) {
    res.status(500).json({ error: 'Failed to start room' });
  }
});

module.exports = router;
