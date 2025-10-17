const express = require("express");
const router = express.Router();
const Product = require("../models/products");

// Create a new product (CRUD)
router.post("/", async (req, res) => {

    try {
        const { name, price, description } = req.body;
        const newProduct = new Product({ name, price, description });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

// fetch product
router.get("/", async(req, res)=> {
    try{
        const products = await Product.find();
        res.json(products)
    }
    catch(error){
        res.status(500).json({message: error.message})
    }

})

// update product
router.put("/:id", async(req, res) =>{
    try{
        const product = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true });
    }

    catch(error){
        res.status(400).json({message: error.message});
    }

}

)

// delete product
router.delete("/:id", async(req, res) =>{
    try{
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }

}

)



module.exports = router;