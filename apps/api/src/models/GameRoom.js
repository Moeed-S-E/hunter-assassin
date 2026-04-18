const mongoose = require('mongoose');
const { Schema } = mongoose;

const PlayerInRoomSchema = new Schema({
  userId:     { type: Schema.Types.ObjectId, ref: 'User' },
  username:   { type: String }, // cached for speed
  role:       { type: String, enum: ['assassin','hunter','civilian', null], default: null },
  targetId:   { type: Schema.Types.ObjectId, ref: 'User', default: null },
  isAlive:    { type: Boolean, default: true },
  score:      { type: Number, default: 0 },
  actionCooldowns: { type: Map, of: Number, default: {} },
  vanishUsed: { type: Boolean, default: false }
});

const GameEventSchema = new Schema({
  type:       { type: String, enum: ['strike','expose','accuse','vanish','observe','miss'] },
  actorId:    { type: Schema.Types.ObjectId, ref: 'User' },
  targetId:   { type: Schema.Types.ObjectId, ref: 'User', default: null },
  success:    { type: Boolean },
  round:      { type: Number },
  timestamp:  { type: Date, default: Date.now }
});

const GameRoomSchema = new Schema({
  roomCode:   { type: String, required: true, unique: true, maxlength: 6 },
  hostId:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status:     { type: String, enum: ['waiting','active','completed'], default: 'waiting' },
  mode:       { type: String, enum: ['classic','realtime','speed','ranked','custom'], default: 'classic' },
  maxPlayers: { type: Number, min: 2, max: 12, default: 6 },
  players:    [PlayerInRoomSchema],
  events:     [GameEventSchema],
  currentRound: { type: Number, default: 0 },
  winner:     { type: String, enum: ['assassins','hunters','civilians', null], default: null },
  settings: {
    timeLimit:     { type: Number, default: null },
    powerEnabled:  { type: Boolean, default: true },
    votingEnabled: { type: Boolean, default: true }
  },
  startedAt:  { type: Date },
  endedAt:    { type: Date }
});

module.exports = mongoose.model('GameRoom', GameRoomSchema);
