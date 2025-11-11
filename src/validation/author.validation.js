const joi = require('joi');

const authorValidation = joi.object({
    name : joi.string().min(3).required().messages({
        'any.required':'Name is Required !',
        'string.min':'Name must be atleast 3 characters long'
    }),
    bio : joi.string().optional(),
    birthYear : joi.number().optional(),
})

module.exports = {authorValidation};
