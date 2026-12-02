require('./config/db')

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ 服务启动成功，监听端口：${PORT}`);
});
