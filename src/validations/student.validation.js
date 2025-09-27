import Joi from "joi";

export const createStudentSchema = Joi.object({
    firstName: Joi.string().min(2).max(100).required(),
    lastName: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    birthDate: Joi.date().iso().optional().allow(null, ""),
    status: Joi.string().valid("active", "inactive").default("active"),
});

export const updateStudentSchema = createStudentSchema.fork(
    ["firstName", "lastName", "email"],
    (schema) => schema.optional()
);
