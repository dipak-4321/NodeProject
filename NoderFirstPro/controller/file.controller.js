const FileModel = require("../model/file.model");
const fs = require("fs");
const ProductModel = require("../model/user.model");
const path = require('path')

const createFile = async (req,res)=>{
    try{
        const file = req.file
        console.log(file)
        const payload = {
            path : (file.destination + file.filename),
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

const fetchFile = async (req, res)=>{
    try{
        const data = await FileModel.find()
        res.status(200).json(data)
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
}

const deleteFile = async (req,res)=>{
    try{
        const {id} = req.params
        const fileDetails = await FileModel.findByIdAndDelete(id)

        if(!fileDetails){
            return res.status(404).json({message : 'File not Found'})
        }

        fs.unlinkSync(fileDetails.path)
        res.status(200).json(fileDetails)
        }catch(err){
        res.status(500).json({message : err.message})    
        }
}

const downloadFile = async (req,res) =>{
    try{
        const {id} = req.params
        const fileInfo = await FileModel.findById(id)
        
        if(!fileInfo){
            return res.status(404).json({message : 'file not found'})
        }

        const root = process.cwd()
        const absolutePath = path.join(root,fileInfo.path)

        res.sendFile(absolutePath, (err)=>{
        if (err) {
            console.log(err);

            if (!res.headersSent) {
                return res.status(500).json({
                    message: "Download failed"
                });
            }
        }   
        })
    }catch(err){
        res.status(500).json({message : err.message})
    }
}

module.exports = {
    createFile,
    fetchFile,
    deleteFile,
    downloadFile
}