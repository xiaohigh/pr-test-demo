const express = require('express');
const productRouter = require('../routes/products');

const app = express();
const PORT = 3000;

app.use(express.json());

// 首页 - API 文档
app.get('/', (req, res) => {
  res.json({
    message: '商品管理系统 API',
    version: '1.0.0',
    endpoints: {
      'GET /': 'API 文档',
      'GET /api/products': '获取所有商品',
      'GET /api/products/:id': '获取单个商品',
      'POST /api/products': '添加商品（待实现）'
    }
  });
});

app.use('/api/products', productRouter);

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
