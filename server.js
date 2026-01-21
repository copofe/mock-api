const express = require('express');
const app = express();

// 解析 JSON 请求体
app.use(express.json());

// 解析 URL-encoded 请求体
app.use(express.urlencoded({ extended: true }));

// 中间件：打印所有请求日志
app.use((req, res, next) => {
  console.log('\n=== 收到请求 ===');
  console.log('时间:', new Date().toLocaleString('zh-CN'));
  console.log('方法:', req.method);
  console.log('路径:', req.url);
  console.log('请求头:', JSON.stringify(req.headers, null, 2));
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('请求体:', req.body);
  }
  console.log('=====================\n');
  next();
});

// POST 接口
app.post('/api/data', (req, res) => {
  res.json({
    success: true,
    message: '数据接收成功',
    receivedData: req.body
  });
});

// 启动服务器（Zeabur 会提供 PORT 环境变量）
const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`服务器运行在端口 ${PORT}`);
  console.log(`POST 接口地址: /api/data`);
});
