const getHomePage = (req, res) => {
  res.send('Welcome to the Inventory Application!');
};

module.exports = {
  getHomePage,
};
