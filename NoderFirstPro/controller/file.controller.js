const FileModel = require("../model/file.model");
const fs = require("fs")

const createFile = async (req,res)=>{
    try{
        const file = req.file
        const payload = {
            path : (file.destination + file.originalname),
            size : file.size,
            filename : file.originalname,
            type : file.mimetype.split("/")[0]
        }
       const newFile = await FileModel.create(payload)
       res.status(200).json(newFile)
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
}
module.exports = {
    createFile
}