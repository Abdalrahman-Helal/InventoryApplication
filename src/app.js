const express = require('express');
const path = require('path');

const indexRouter = require('./routes/indexRouter');
const productRouter = require('./routes/productRouter');
const categoryRouter = require('./routes/categoryRouter');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/', indexRouter);
app.use('/products', productRouter);
app.use('/categories', categoryRouter);

app.use((err, req, res, next) => {
  res.status(400).json({
    status: 'fail',
    message: err.message,
  });
});

module.exports = app;
