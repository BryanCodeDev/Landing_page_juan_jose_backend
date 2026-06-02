const express = require('express');
const { body } = require('express-validator');
const { register, login, logout, forgotPassword, resetPassword } = require('../controllers/authController');

const router = express.Router();

router.post('/register', [
    body('username').notEmpty().isLength({ min: 3 }),
    body('nombre').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
], register);

router.post('/login', [
    body('email').isEmail(),
    body('password').notEmpty(),
], login);

router.post('/logout', logout);
router.post('/forgot-password', [body('email').isEmail()], forgotPassword);
router.post('/reset-password', [body('token').notEmpty(), body('password').isLength({ min: 6 })], resetPassword);

module.exports = router;