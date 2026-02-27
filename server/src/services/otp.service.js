const generateOTP = require('../utils/generateOTP')
const transporter = require('../config/mail')

const sendOTP = async (email) => {
  const otp = generateOTP()

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'OTP Verification',
    text: `Your OTP is ${otp}`,
  })

  return otp
}

module.exports = { sendOTP }