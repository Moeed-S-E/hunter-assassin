const GameRoom = require('../models/GameRoom');
// const { GameEngine } = require('@hunter/shared/src/engine/GameEngine'); // Placeholder for when GameEngine is fully implemented

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Join room channel
    socket.on('room:join', async (data) => {
      const { roomCode, userId } = data;
      socket.join(roomCode);
      socket.data = { roomCode, userId };
      
      try {
        const room = await GameRoom.findOne({ roomCode });
        if (room) {
          // Broadcast to everyone in room including sender
          io.to(roomCode).emit('room:updated', { players: room.players });
        }
      } catch (e) {
        console.error('Error on room:join', e);
      }
    });

    // Handle generic actions
    socket.on('action:perform', async (data) => {
      const { roomCode, actionType, targetId } = data;
      const actorId = socket.data.userId;

      try {
        const room = await GameRoom.findOne({ roomCode });
        if (!room || room.status !== 'active') {
          return socket.emit('error:action', { message: 'Invalid room or game not active' });
        }

        // --- STUB: In complete implementation, pass action to GameEngine ---
        // const result = GameEngine.processAction(room, { actorId, actionType, targetId });
        
        let success = false;
        let sanitizedEffect = '';

        if (actionType === 'strike') {
          // Naive check
          const target = room.players.find(p => p.userId.toString() === targetId);
          if (target && target.isAlive) {
            target.isAlive = false;
            success = true;
            sanitizedEffect = 'Player eliminated';
          }
        } else if (actionType === 'expose') {
          const target = room.players.find(p => p.userId.toString() === targetId);
          if (target && target.role === 'assassin') {
            target.isAlive = false;
            success = true;
            sanitizedEffect = 'Assassin exposed!';
          } else {
            sanitizedEffect = 'Exposure failed';
          }
        }

        // Save DB state
        room.events.push({
          type: actionType,
          actorId,
          targetId,
          success,
          round: room.currentRound
        });

        await room.save();

        io.to(roomCode).emit('action:result', {
          actorId,
          actionType,
          success,
          sanitizedEffect
        });

        if (success && sanitizedEffect === 'Player eliminated') {
           io.to(roomCode).emit('player:eliminated', { playerId: targetId, method: actionType });
        }

        // --- STUB: Check Win Conditions ---
        // if (GameEngine.checkWinCondition(room)) {
        //   io.to(roomCode).emit('game:over', { winner: room.winner });
        // }

      } catch (e) {
        socket.emit('error:action', { message: 'Action failed due to server error' });
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};
