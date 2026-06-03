const express = require('express');
const { body } = require('express-validator');
const { getProfile, updateProfile, updatePhoto, changePassword } = require('../controllers/userController');
const { getAllUsers, getUserById, createUser, updateUser, deleteUser } = require('../controllers/allUserController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');
const upload = require('../utils/multer');

const router = express.Router();

router.get('/profile', authMiddleware, getProfile);
router.get('/', authMiddleware, roleMiddleware('admin'), getAllUsers);
router.get('/:id', authMiddleware, roleMiddleware('admin'), getUserById);
router.put('/profile', authMiddleware, [
  body('nombre').optional().notEmpty(),
  body('email').optional().isEmail(),
], updateProfile);
router.put('/photo', authMiddleware, upload.single('foto'), updatePhoto);
router.put('/password', authMiddleware, changePassword);
router.post('/', authMiddleware, roleMiddleware('admin'), [
  body('username').notEmpty().trim(),
  body('nombre').notEmpty().trim(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], createUser);
router.put('/:id', authMiddleware, roleMiddleware('admin'), updateUser);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteUser);

module.exports = router;
