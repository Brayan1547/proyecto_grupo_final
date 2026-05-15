const express = require('express');

const products = express.Router();

products.get('/',function(req, res){
    res.json({ 
        msg:'obtiene todos los productos'
    });
} );

module.exports = products;