import { Op } from 'sequelize';
import { Student } from './../models/student.model.js';

export const createStudent = async (req, res, next) => {
    try {
        const { firstName, lastName, email, birthDate, status } = req.body;
        const student = await Student.create({ firstName, lastName, email, birthDate, status });
        return res.status(201).json({ message: "create new student", data: student });
    } catch (error) {
        next(error);
    }
}

export const getAllStudentList = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page ?? "1", 10);
        const limit = parseInt(req.query.limit ?? "10", 10);
        const offset = (page - 1) * limit;
        const q = (req.query.q ?? "").trim();
        const status = req.query.status;

        const where = {};
        if (q) {
            where[Op.or] = [
                { firstName: { [Op.like]: `%${q}%` } },
                { lastName: { [Op.like]: `%${q}%` } },
                { email: { [Op.like]: `%${q}%` } },
            ];
        }
        if (status) where.status = status;

        const { rows, count } = await Student.findAndCountAll({
            where,
            limit,
            offset,
            order: [["id", "DESC"]],
        });
        return res.status(200).json({ meta: { page, limit, total: count, pages: Math.ceil(count / limit) }, data: rows });
    } catch (error) {
        next(error);
    }
}

export const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        return res.status(200).json({ message: "student found successfully!", data: student });
    } catch (error) {
        next(error);
    }
}

export const updateStudentById = async (req, res, next) => {
    try {
        const { firstName, lastName, email, birthDate, status } = req.body;
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });

        await student.update({ firstName, lastName, email, birthDate, status });
        return res.status(200).json({ message: "update successfully!", data: student });
    } catch (error) {
        next(error);
    }
}

export const deleteStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });

        await student.destroy();
        return res.status(204).json({ message: "delete successfully!" });
    } catch (err) {
        next(err);
    }
};