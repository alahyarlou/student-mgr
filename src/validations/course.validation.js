import Joi from "joi";

export const createCourseSchema = Joi.object({
    code: Joi.string().alphanum().min(2).max(20).required(),
    title: Joi.string().min(2).max(200).required(),
    capacity: Joi.number().integer().min(1).max(1000).default(30),
    units: Joi.number().integer().min(1).max(5).default(3),
});

export const updateCourseSchema = createCourseSchema.fork(
    ["code", "title"], (s) => s.optional()
);