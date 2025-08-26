import express from 'express';
import { createEducation, deleteEducation, getEducation, getEducations, patchEducation } from '../controller/education.controller';

const educationRouter = express.Router();

educationRouter.post('/', createEducation);
educationRouter.get('/', getEducations);
educationRouter.get('/:id', getEducation);
educationRouter.delete('/:id', deleteEducation);
educationRouter.patch('/:id', patchEducation);

export default educationRouter;
