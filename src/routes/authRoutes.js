const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

/**
 * GET /login
 * Renders the login page
 */
// router.get('/login', authController.loginPage);

/**
 * GET /logout
 * Logs out user and redirects to landing
 */
router.get('/logout', authController.logout);

module.exports = router;
