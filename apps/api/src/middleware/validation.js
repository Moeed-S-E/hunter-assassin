const Joi = require('joi');

const roomSchema = Joi.object({
  mode: Joi.string().valid('classic', 'realtime', 'speed', 'offline').default('classic'),
  settings: Joi.object({
    maxPlayers: Joi.number().min(2).max(10),
    isPrivate: Joi.boolean(),
  }).optional()
});

const validateRoomCreation = (req, res, next) => {
  const { error } = roomSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = {
  validateRoomCreation
};
