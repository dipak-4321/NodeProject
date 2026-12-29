const ProductModel = require("../model/product.model");
const bcrypt = require('bcrypt')

const signup = async (req,res) =>{
    try{
        await ProductModel.create(req.body)
        res.status(200).json({message : "signup sucessfully"})
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
}

const login = async (req , res) => {
    try{
        const loginInfo = req.body
        const userInfo = await ProductModel.findOne({email : loginInfo.email})
        if(!userInfo){
            res.status(401).json({message : "user does not exist"})
            return
        }
        if(!bcrypt.compareSync(loginInfo.password,userInfo.password)){
           res.status(401).json({message : "incorrect password"})
            return
        }
        res.status(200).json({message : "Login sucessfully"})
    }
    catch(err)
    {
        res.status(500).json({message : err.message})
    }
}
module.exports = {
    signup,
    login
}