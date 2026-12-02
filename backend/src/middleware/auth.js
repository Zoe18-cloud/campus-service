const { verifyToken } = require('../config/jwt')

module.exports = function (req, res, next) {
  // 从请求头拿token，格式：Authorization: Bearer xxxxxx
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.json({ code: 403, msg: '缺少token，请先登录' })
  }
  const token = authHeader.split(' ')[1]
  if (!token) {
    return res.json({ code: 403, msg: 'token格式错误' })
  }
  const userInfo = verifyToken(token)
  if (!userInfo) {
    return res.json({ code: 403, msg: 'token无效或已过期' })
  }
  // 把解析出来的用户信息挂载到req上，后面接口直接用
  req.user = userInfo
  next()
}
