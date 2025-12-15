const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connect = require('./dbconfig.js')
const router = require('./userRoute.js')

const app = express()

PORT = process.env.PORT || 5050

// parse the data in the json format
app.use( express.json() )
app.use( cors({
    // frontend domains
        origin: ['https://myfrontend.vercel.app', 'http://localhost:5500'],
        methods: ['GET', 'POST', 'PATCH', 'DELETE'],
        credentials: true,
    }) )

app.use('/student' , router)

app.listen(PORT , ()=>{
    console.log(`server is running on port ${PORT}`)
    connect()
})