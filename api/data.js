export default function handler(req, res) {
  // 只接受 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只支持 POST 请求' });
  }

  // 打印接收到的数据
  console.log('\n=== 收到 POST 请求 ===');
  console.log('时间:', new Date().toLocaleString('zh-CN'));
  console.log('请求体:', req.body);
  console.log('=====================\n');

  // 返回响应
  res.json({
    success: true,
    message: '数据接收成功',
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
}
