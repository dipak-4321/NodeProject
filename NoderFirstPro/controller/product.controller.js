const ProductModel = require("../model/product.model");

const signup = async (req,res) =>{
    try{
        await ProductModel.create(req.body)
        res.status(200).json({message : "signup sucessfully"})
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
}
module.exports = {
    signup
}