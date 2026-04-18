const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
  firebaseUID:   { type: String, required: true, unique: true },
  username:      { type: String, required: true, unique: true, minlength: 3, maxlength: 20 },
  email:         { type: String, required: true, unique: true },
  avatarUrl:     { type: String, default: null },
  fcmToken:      { type: String, default: null },
  rank:          { type: String, enum: ['Rookie','Shadow','Phantom','Ghost','Specter'], default: 'Rookie' },
  elo:           { type: Number, default: 1000 },
  stats: {
    gamesPlayed:     { type: Number, default: 0 },
    wins:            { type: Number, default: 0 },
    losses:          { type: Number, default: 0 },
    kills:           { type: Number, default: 0 },
    timesExposed:    { type: Number, default: 0 },
    assassinWins:    { type: Number, default: 0 },
    hunterWins:      { type: Number, default: 0 },
    civilianWins:    { type: Number, default: 0 },
  },
  offlineStats: {
    levelsCompleted: { type: Number, default: 0 },
    totalStars:      { type: Number, default: 0 },
    endlessHighScore:{ type: Number, default: 0 },
    botKills:        { type: Number, default: 0 },
  },
  badges:        [{ type: String }],
  createdAt:     { type: Date, default: Date.now },
  lastActive:    { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
