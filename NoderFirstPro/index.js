const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')
mongoose.connect(process.env.DB)

const express = require('express')
const morgan = require('morgan')
const { signup, login } = require('./controller/product.controller')
const app = express()
app.listen(8080,console.log('server is running'))

app.use(morgan("dev"))
app.use(express.static('view'))
app.use(express.json())
app.use(express.urlencoded({extended : false}))

app.post('/signup', signup)
app.post('/login', login)