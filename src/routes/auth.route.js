const express = require('express');
const validate = require('../middlewares/validate.middleware');
const authValidation = require('../validations/auth.validation');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.get('/', (req, res) => res.send('Auth root'));

/**
 * @swagger
 * /auth/google:
 *   post:
 *     summary: Login with Google
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - idToken
 *             properties:
 *               idToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 tokens:
 *                   type: object
 */
router.post('/google', validate(authValidation.googleLogin), authController.googleLogin);

/**
 * @swagger
 * /auth/login/default:
 *   post:
 *     summary: Login as Default Admin (Mock)
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/login/default', async (req, res, next) => {
    try {
        req.body.idToken = 'mock_adminUser';
        return authController.googleLogin(req, res, next);
    } catch (err) {
        next(err);
    }
});

/**
 * @swagger
 * /auth/login/default-user:
 *   post:
 *     summary: Login as Default User (Mock)
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/login/default-user', async (req, res, next) => {
    try {
        req.body.idToken = 'mock_regularUser';
        return authController.googleLogin(req, res, next);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
