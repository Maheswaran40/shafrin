const productModel = require("../model/product")


async function addProduct(req, res) {
    try {
        let { productName, productPrice, productDesc } = req.body

        let data = new productModel({
            productName,
            productPrice,
            productDesc
        })

        await data.save()

         await fetch(process.env.PABBLY_WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                productName,
                productPrice,
                productDesc
            })
        });

        res.status(201).json({
            message: "Product added successfully",
            data:data
        });

    }
    catch (err) {
        console.log("product adding error", err.message);
        res.status(400).send("product not added", err.message)
    }
}

module.exports = { addProduct }