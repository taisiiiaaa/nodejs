import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { updateAvatar } from '../controllers/userController.js';
import { uploadAvatar } from '../middleware/multer.js';

const router = Router();

router.patch(
  '/users/me/avatar',
  authenticate,
  uploadAvatar.single('avatar'),
  updateAvatar,
);

export default router;
