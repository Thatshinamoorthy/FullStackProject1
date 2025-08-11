const bodyParser = require('body-parser');
const express = require('express');
const app = express();
const cors = require('cors');
const nodemon = require('nodemon');
 
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const orders = require('./Routes/Orders');

app.use("/orders",orders);

module.exports = app;