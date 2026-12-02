const jwt = require('jsonwebtoken')

// 密钥，自己随便改一串，项目里不要泄露
const SECRET_KEY = 'campus-service-2026-secret'

// 生成token
function generateToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: '2h' }) // 2小时过期
}

// 校验token
function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY)
  } catch (err) {
    return null
  }
}

module.exports = { generateToken, verifyToken }
