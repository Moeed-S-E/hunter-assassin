const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/v1/users/sync
 * @desc    Sync Firebase User with MongoDB. Create if doesn't exist.
 * @access  Private
 */
router.post('/sync', verifyToken, async (req, res) => {
  try {
    const { uid, email } = req.user;
    
    let user = await User.findOne({ firebaseUID: uid });
    
    if (!user) {
      // Create new user record
      // Logic: Use email prefix as initial username, ensure uniqueness
      let baseUsername = email.split('@')[0].substring(0, 15);
      let username = baseUsername;
      let counter = 1;
      
      while (await User.findOne({ username })) {
        username = `${baseUsername}_${counter}`;
        counter++;
      }

      user = new User({
        firebaseUID: uid,
        email: email,
        username: username,
        lastActive: new Date()
      });
      
      await user.save();
      console.log(`Created new MongoDB profile for user: ${username} (${uid})`);
    } else {
      user.lastActive = new Date();
      await user.save();
    }

    res.status(200).json({
      message: 'User synchronized successfully',
      user: {
        firebaseUID: user.firebaseUID,
        username: user.username,
        email: user.email,
        rank: user.rank,
        elo: user.elo,
        stats: user.stats
      }
    });
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: 'Failed to synchronize user profile' });
  }
});

module.exports = router;
