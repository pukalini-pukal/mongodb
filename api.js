const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const EmployeeModel = require('./employee');

// Connecting to database
const query = 'mongodb://localhost:27017/University'


mongoose.connect(query)
 .then(()=>{
    console.log("Database connected successfully!");
 })
 .catch((error)=>{
    console.log("Error connected to the database:" +error);
 });


module.exports = router;

