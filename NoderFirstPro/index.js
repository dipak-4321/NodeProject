const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')
mongoose.connect(process.env.DB)

const express = require('express')
const morgan = require('morgan')
const app = express()
app.listen(8080,console.log('server is running'))

app.use(morgan("dev"))
app.use(express.static('view'))

app.get('/',(req,res)=>{
    res.status(200).send("sucess")
})