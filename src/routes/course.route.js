import { Router } from 'express'
import { getAllCourseList, createCourse, getCourseById, updateCourseById, deleteCourseById } from './../controllers/course.controller.js'
import { validate } from './../middlewares/validate.js'
import { createCourseSchema, updateCourseSchema } from './../validations/course.validation.js'
const router = Router();

router.post('/', validate(createCourseSchema), createCourse);
router.get('/', getAllCourseList);
router.get('/:id', getCourseById);
router.put('/:id', validate(updateCourseSchema), updateCourseById);
router.delete('/:id', deleteCourseById);
// router.get('/:id/student', getCourseOfStudentById);


export default router;
