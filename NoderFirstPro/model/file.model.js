const {Schema , model} = require('mongoose')

const fileSchema = new Schema({
    path : {
        type : String,
        required : true,
        trim : true,
        lowercase : true
    },
    filename : {
        type : String,
        required : true,
        trim : true,
        lowercase : true
    },
    size : {
        type : Number,
        required : true,
        lowercase : true
    },  
    type : {
        type : String,
        required : true,
        trim : true,
        lowercase : true
    }
},{timestamps : true})

const FileModel = model("File",fileSchema)
module.exports = FileModel