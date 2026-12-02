const mongoose =require("mongoose")

const productSchema = mongoose.Schema({
    productName :{
        type:String , required : true 
    },
    productPrice : {
        type:String , required : true 
    },
    productDesc :{
         type:String , required : true 
    }
})

const productModel = mongoose.model("product",productSchema)
module.exports = productModel