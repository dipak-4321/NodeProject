const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')
mongoose.connect(process.env.DB)

const express = require('express')
const multer = require('multer')
const {v4: uniqueId} = require('uuid')

const storage = multer.diskStorage({
    destination: (req,file,next)=>{
        console.log(file)
        next(null,'files/')
    },
    filename : (req,file,next)=>{
        const ext = file.originalname.split(".")[1]
        newname =`${uniqueId()}.${ext}`
        next(null,newname)
    }
})
const upload = multer({storage : storage})

const morgan = require('morgan')
const cors = require('cors')

const { signup, login } = require('./controller/user.controller')
const { createFile, fetchFile, deleteFile, downloadFile } = require('./controller/file.controller')
const { fetchDashboard } = require('./controller/dashboard.controller')

const app = express()
app.listen(8080,console.log('server is running'))

app.use(morgan("dev"))
app.use(express.static('view'))
app.use(express.json())
app.use(express.urlencoded({extended : false}))
app.use(cors({
    origin : 'http://127.0.0.1:5500'
}))

app.post('/signup', signup)
app.post('/login', login)
app.post('/file',upload.single('file'),createFile)
app.get('/file',fetchFile)
app.get('/file/download/:id',downloadFile)
app.get('/dashboard',fetchDashboard)
app.delete('/file/:id',deleteFile)

