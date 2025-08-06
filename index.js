const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const bodyParser = require('body-parser');
const receipeRoutes = require('./routes/receipe');

const app = express();

app.use(bodyParser.json());


app.use('/receipes', receipeRoutes);

app.use((err, req, res, next)=>{
    res.status(err.status || 500).json({message : err.message});

})


mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("mongo db connected");
    app.listen(3001, ()=> console.log("server running on port 3001"));   
}).catch(err=> console.error('connection error:', err));


module.exports = app;