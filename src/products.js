const products = [
  { id: '1', name: 'iPhone 16', price: 6999, stock: 100 },
  { id: '2', name: 'MacBook Pro', price: 14999, stock: 50 },
  { id: '3', name: 'AirPods Pro', price: 1899, stock: 200 }
];

function getAll() {
  return products;
}

function getById(id) {
  return products.find(p => p.id === id) || null;
}

module.exports = { getAll, getById };
