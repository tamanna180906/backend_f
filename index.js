require('node:dns').setServers(['1.1.1.1', '8.8.8.8'])
const express = require('express');
const app=express()
const cors = require('cors');
const mongoose = require('mongoose');
const dbConnection = require('./config/dbConnection');
const authRoute=require("./routes/authRoute")
require('dotenv').config()
const { rateLimit } =require ('express-rate-limit')
const { swaggerUi, swaggerDocs } = require('./config/swagger')
app.use('/swag', swaggerUi.serve, swaggerUi.setup(swaggerDocs))



dbConnection()
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 5, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})

// Apply the rate limiting middleware to all requests.
app.use(limiter)


app.use('/api/v1/auth',authRoute)




app.listen(8000,()=>{
    console.log('Server is running');
    
})



// mongodb+srv://backend_f:kijevai@cluster0.qedw48h.mongodb.net/
// kijevai
// backend_f
