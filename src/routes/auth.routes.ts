import express from 'express';
const router = express.Router();
import { login, signup, logout, validateUser, changePassword } from '../controller/auth.controller';

router.post('/login', login);
router.post('/signup', signup);
router.post('/logout', logout);
router.post('/validate', validateUser);
router.post('/change', changePassword);

export default router;
