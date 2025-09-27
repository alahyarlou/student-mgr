import { Router } from 'express'
import { createStudent, getAllStudentList, getStudentById, updateStudentById, deleteStudentById } from './../controllers/student.controller.js'
import { createStudentSchema, updateStudentSchema } from './../validations/student.validation.js'
import { validate } from './../middlewares/validate.js'

const router = Router();

router.post('/', validate(createStudentSchema), createStudent);
router.get('/', getAllStudentList);
router.get('/:id', getStudentById);
router.put('/:id', validate(updateStudentSchema), updateStudentById);
router.delete('/:id', deleteStudentById);
// router.get('/:id/courses', getStudentCourseById);


export default router;
