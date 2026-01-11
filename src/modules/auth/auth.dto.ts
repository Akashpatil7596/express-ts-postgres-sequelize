import Joi from 'joi';

export const resetPasswordDto = Joi.object({
    token: Joi.string().required(),
    password: Joi.string().min(4).required(),
    confirmPassword: Joi.string().required().valid(Joi.ref('password')),
}).required();
