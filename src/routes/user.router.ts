import express from 'express';
import { getAllUsers, getOneUser, patchUser, deleteUser } from '../controller/user.controller';

const userRouter = express.Router();


userRouter.get('/', getAllUsers);

userRouter.get('/:id', getOneUser);

userRouter.patch('/:id', patchUser);

userRouter.delete('/:id', deleteUser);

export default userRouter;
