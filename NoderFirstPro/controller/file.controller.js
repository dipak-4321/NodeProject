const FileModel = require("../model/file.model");
const fs = require("fs")

const createFile = async (req,res)=>{
    try{

    }
    catch(err){
        res.status(500).json({message : err.message})
    }
}
module.exports = {
    createFile
}