const pool = require('../config/db')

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
