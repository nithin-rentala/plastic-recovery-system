const Joi = require('joi');

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const messages = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({
        success: false,
        message: messages
      });
    }
    next();
  };
};

// ── Validation Schemas ──────────────────────────────────

const signupSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required()
    .messages({ 'any.required': 'Name is required' }),
  email: Joi.string().email().required()
    .messages({ 'any.required': 'Email is required' }),
  password: Joi.string().min(6).required()
    .messages({ 'any.required': 'Password is required', 'string.min': 'Password must be at least 6 characters' })
});

const loginSchema = Joi.object({
  email: Joi.string().email().required()
    .messages({ 'any.required': 'Email is required' }),
  password: Joi.string().required()
    .messages({ 'any.required': 'Password is required' })
});

const contributionSchema = Joi.object({
  weightKg: Joi.number().positive().required()
    .messages({ 'any.required': 'Weight is required' }),
  plasticType: Joi.string().valid('PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS', 'Other').required()
    .messages({ 'any.required': 'Plastic type is required' }),
  date: Joi.date().max('now').required()
    .messages({ 'any.required': 'Date is required' }),
  location: Joi.string().trim().max(200).allow(''),
  description: Joi.string().trim().max(500).allow('')
});

const profileUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50),
  avatar: Joi.string().allow('')
});

module.exports = {
  validate,
  signupSchema,
  loginSchema,
  contributionSchema,
  profileUpdateSchema
};
