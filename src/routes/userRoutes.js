import express from 'express';
import { getUsers, getUser, updateUser, deleteUser, uploadAvatar } from '../controllers/userController.js';
import { verifyToken, ensureSelf } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', verifyToken, getUsers);
router.get('/:id', verifyToken, getUser);
router.put('/:id', verifyToken, ensureSelf, updateUser);     // only self can update
router.delete('/:id', verifyToken, ensureSelf, deleteUser);  // only self (or adapt for admin)
router.post('/avatar', verifyToken, upload.single('file'), uploadAvatar); // upload current user avatar

export default router;
