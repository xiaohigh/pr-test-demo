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

let nextId = 4;

function generateId() {
  return String(nextId++);
}

function create(data) {
  const product = {
    id: generateId(),
    name: data.name,
    price: data.price,
    stock: data.stock || 0
  };
  products.push(product);
  return product;
}

module.exports = { getAll, getById, create };
