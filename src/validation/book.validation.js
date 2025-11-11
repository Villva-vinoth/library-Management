const joi = require('joi');

const bookValidation = joi.object({
    title : joi.string().required().messages({
        'any.required':'Title is Required !',
    }),
    genre : joi.string().optional(),
    publishedYear : joi.number().optional(),
    author:joi.string().required().messages({
        'any.required':'Author is Required !'
    })
})

module.exports = {bookValidation};
