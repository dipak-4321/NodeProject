const {Schema , model} = require("mongoose")
const bcrypt = require('bcrypt')

const productSchema = new Schema({
    fullname : {
        type : String,
        trim : true,
        required : true,

    },
    email : {
        type : String,
        required : true,
        match : [
            /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9._%+-]+@gmail\.com$/,
            'Invalid Email'
        ]
    },
    number : {
        type : String,
        required : true,
        maxlength : 13
    },
    password : {
        type : String,
        required : true,
        trim : true,
        maxlength : 15,
        minlength : 4
    }
},{timestamps : true})

productSchema.pre('save',async function(){
    const count = await model("Product").countDocuments({email : this.email})
    if(count > 0){
        throw new Error("Email already exist")
    }
})

productSchema.pre('save',async function(){
    const encryptedPassword = await bcrypt.hash(this.password.toString(),12)
    this.password = encryptedPassword
})

const ProductModel = model("Product" , productSchema)

module.exports = ProductModel
