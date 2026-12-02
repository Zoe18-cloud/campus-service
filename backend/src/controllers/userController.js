const pool = require('../config/db')
const { generateToken } = require('../config/jwt') // 挪到最上面

// 获取全部用户
exports.getUserList = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM user')
    res.json({
      code: 200,
      msg: '查询成功',
      data: rows
    })
  } catch (err) {
    console.error(err)
    res.json({
      code: 500,
      msg: '查询失败',
      data: null
    })
  }
}

// 用户注册
exports.register = async (req, res) => {
  try {
    const { username, password, nickname, phone } = req.body
    if (!username || !password) {
      return res.json({ code: 400, msg: '用户名和密码不能为空' })
    }
    const [exist] = await pool.query('SELECT * FROM user WHERE username = ?', [username])
    if (exist.length > 0) {
      return res.json({ code: 400, msg: '用户名已存在' })
    }
    const sql = 'INSERT INTO user(username,password,nickname,phone) VALUES (?,?,?,?)'
    await pool.query(sql, [username, password, nickname, phone])
    res.json({ code: 200, msg: '注册成功' })
  } catch (err) {
    console.error(err)
    res.json({ code: 500, msg: '注册失败' })
  }
}

// 用户登录
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.json({ code: 400, msg: '用户名和密码不能为空' })
    }
    const [rows] = await pool.query('SELECT * FROM user WHERE username = ?', [username])
    if (rows.length === 0) {
      return res.json({ code: 401, msg: '用户名不存在' })
    }
    const user = rows[0]
    if (user.password !== password) {
      return res.json({ code: 401, msg: '密码错误' })
    }
    const token = generateToken({ id: user.id, username: user.username })

    res.json({
      code: 200,
      msg: '登录成功',
      data: {
        token,
        username: user.username,
        nickname: user.nickname
      }
    })
  } catch (err) {
    console.error(err)
    res.json({ code: 500, msg: '登录失败' })
  }
}

// 获取当前登录用户信息（需要鉴权）
exports.getCurrentUser = async (req, res) => {
  try {
    // req.user 是auth中间件解析出来的
    const userId = req.user.id
    const [rows] = await pool.query('SELECT id,username,nickname,phone FROM user WHERE id = ?', [userId])
    if (rows.length === 0) {
      return res.json({ code: 404, msg: '用户不存在' })
    }
    res.json({
      code: 200,
      msg: '查询成功',
      data: rows[0]
    })
  } catch (err) {
    console.error(err)
    res.json({ code: 500, msg: '查询失败' })
  }
}

