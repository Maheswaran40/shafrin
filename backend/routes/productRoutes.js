const express = require("express")
const productRoute = express.Router()
const {addProduct} = require("../controllers/productController")

productRoute.post("/productadd",addProduct)
module.exports = productRoute