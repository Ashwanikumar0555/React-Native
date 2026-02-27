const express = require('express')
const router = express.Router()

const {
  register,
  login,
  verifyOTP,
} = require('../controllers/auth.controller')

const protect = require('../middleware/auth.middleware')

/**
 * @route   POST /api/auth/register
 * @desc    Register new user and send OTP
 * @access  Public
 */
router.post('/register', register)

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Verify OTP and activate account
 * @access  Public
 */
router.post('/verify-otp', verifyOTP)

/**
 * @route   POST /api/auth/login
 * @desc    Login user and generate JWT
 * @access  Public
 */
router.post('/login', login)

/**
 * @route   GET /api/auth/profile
 * @desc    Get logged in user profile (Protected)
 * @access  Private
 */
router.get('/profile', protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Protected route accessed successfully',
    user: req.user,
  })
})

module.exports = router