

import Joi from 'joi';

export const addImages = Joi.object({
    images: Joi.array().items(
        Joi.object({
            fieldname: Joi.string().required(),
            originalname: Joi.string().required(),
            encoding: Joi.string().required(),
            mimetype: Joi.string().valid('image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/jiff').required(),
            size: Joi.number().max(5242880).required(),
            buffer: Joi.any(),
            destination: Joi.string().required(),
            filename: Joi.string().required(),
            path: Joi.string().required(),
        }).required()).required()
})