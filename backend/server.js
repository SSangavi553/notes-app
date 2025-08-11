const express = require('express');
const cors = require('cors')

const connectDb = require('./config/db')


const authRoutes = require('./route/authRoutes')


const app  = express()

app.use(cors())
app.use(express.json())



connectDb()
app.use('/auth', authRoutes)

app.listen(3000, ()=> {
    console.log("server is running at http://localhost:3000")})