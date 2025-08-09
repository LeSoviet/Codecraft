const products = require('../data/products'); // Datos de prueba

// @desc   Fetch all products
// @route  GET /api/products
// @access Public
const getProducts = (req, res) => {
  // TAREA 4: Reemplaza esto para que obtenga los datos de la base de datos.
  res.json(products);
};

// @desc   Fetch single product
// @route  GET /api/products/:id
// @access Public
const getProductById = (req, res) => {
  // TAREA 5: Implementa la lógica para encontrar un producto por su ID.
  const product = products.find((p) => p._id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = { getProducts, getProductById };
