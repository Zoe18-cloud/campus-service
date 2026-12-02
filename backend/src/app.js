const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// 先创建app实例
const app = express();

// 全局中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 全局限流：每分钟最多60次请求
const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { code: 1006, message: "请求过于频繁，请稍后再试" }
});
app.use(globalLimiter);

// 静态资源：图片上传目录
app.use('/uploads', express.static('uploads'));

// ✅ 移到这里！先有app，再加载路由、挂载
const userRoutes = require('./routes/userRoutes')
app.use('/api/user', userRoutes)
console.log('✅ user路由挂载完成')

// 路由（后面再陆续挂载）
// const apiRouter = require('./routes');
// app.use('/api', apiRouter);

// 全局异常捕获
app.use((err, req, res, next) => {
  console.error(err);
  return res.json({
    code: 9999,
    message: "服务器内部错误",
    data: null
  });
});

module.exports = app;
