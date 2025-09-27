import { Course } from './../models/course.model.js'

export const createCourse = async (req, res, next) => {
    try {
        const { code, title, capacity, units } = req.body;
        const course = await Course.create({ code, title, capacity, units });
        return res.status(201).json({ data: course });
    } catch (err) {
        next(err);
    }
};

export const getAllCourseList = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page ?? "1", 10);
        const limit = parseInt(req.query.limit ?? "10", 10);
        const offset = (page - 1) * limit;
        const q = (req.query.q ?? "").trim();

        const where = {};
        if (q) {
            where[Op.or] = [
                { code: { [Op.like]: `%${q}%` } },
                { title: { [Op.like]: `%${q}%` } },
            ];
        }

        const { rows, count } = await Course.findAndCountAll({
            where,
            limit,
            offset,
            order: [["id", "DESC"]],
        });

        return res.json({
            data: rows,
            meta: { page, limit, total: count, pages: Math.ceil(count / limit) },
        });
    } catch (err) {
        next(err);
    }
};

export const getCourseById = async (req, res, next) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });
        return res.json({ data: course });
    } catch (err) {
        next(err);
    }
};

export const updateCourseById = async (req, res, next) => {
    try {
        const { code, title, capacity, units } = req.body;
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });

        await course.update({ code, title, capacity, units });
        return res.json({ data: course });
    } catch (err) {
        next(err);
    }
};

export const deleteCourseById = async (req, res, next) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });

        await course.destroy();
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
};