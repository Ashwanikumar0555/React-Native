const User = require('../models/user.model')
const bcrypt = require('bcryptjs')
const { sendOTP } = require('../services/otp.service')
const { generateToken } = require('../services/token.service')

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' })

    const hashedPassword = await bcrypt.hash(password, 10)

    const otp = await sendOTP(email)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      otp,
      otpExpiry: Date.now() + 5 * 60 * 1000,
    })

    res.status(201).json({ message: 'OTP sent to email' })
  } catch (error) {
    next(error)
  }
}

exports.verifyOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body

    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'User not found' })

    if (user.otp !== otp || user.otpExpiry < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' })
    }

    user.isVerified = true
    user.otp = null
    user.otpExpiry = null
    await user.save()

    const token = generateToken(user._id)

    res.json({ token })
  } catch (error) {
    next(error)
  }
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'User not found' })

    if (!user.isVerified)
      return res.status(400).json({ message: 'Please verify OTP first' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' })

    const token = generateToken(user._id)

    res.json({ token })
  } catch (error) {
    next(error)
  }
}