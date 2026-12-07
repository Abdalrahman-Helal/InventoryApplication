const getAllProducts = async (req, res) => {
  res.send('All products');
};

const getProductById = async (req, res) => {
  res.send(`Product ID: ${req.params.productId}`);
};

module.exports = {
  getAllProducts,
  getProductById,
};
