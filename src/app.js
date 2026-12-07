const express = require('express');
const path = require('path');

const indexRouter = require('./routes/indexRouter');
const productRouter = require('./routes/productRouter');
const categoryRouter = require('./routes/categoryRouter');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../public')));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/', indexRouter);
app.use('/products', productRouter);
app.use('/categories', categoryRouter);

module.exports = app;
