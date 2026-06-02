const express = require('express');
const { body } = require('express-validator');
const { getProfile, updateProfile, updatePhoto, changePassword } = require('../controllers/userController');
const { getAllUsers } = require('../controllers/allUserController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');
const upload = require('../utils/multer');

const router = express.Router();

router.get('/profile', authMiddleware, getProfile);
router.get('/', authMiddleware, roleMiddleware('admin'), getAllUsers);
router.put('/profile', authMiddleware, [
    body('nombre').optional().notEmpty(),
    body('email').optional().isEmail(),
], updateProfile);
router.put('/photo', authMiddleware, upload.single('foto'), updatePhoto);
router.put('/password', authMiddleware, changePassword);

module.exports = router;