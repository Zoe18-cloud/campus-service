const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 测试数据库连接
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ MySQL数据库连接成功');
    conn.release();
  } catch (err) {
    console.error('❌ 数据库连接失败：', err);
  }
})();

module.exports = pool;
