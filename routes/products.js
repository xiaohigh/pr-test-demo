const express = require('express');
const router = express.Router();
const { getAll, getById, create } = require('../src/products');

// GET /api/products - 获取所有商品
router.get('/', (req, res) => {
  const products = getAll();
  res.json({ success: true, data: products, total: products.length });
});

// GET /api/products/:id - 获取单个商品
router.get('/:id', (req, res) => {
  const product = getById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: '商品不存在' });
  }
  res.json({ success: true, data: product });
});

// POST /api/products - 添加商品
router.post('/', (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ success: false, message: '商品名称和价格不能为空' });
  }
  const product = create({ name, price, stock });
  res.status(201).json({ success: true, data: product });
});

module.exports = router;
