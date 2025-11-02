// const express = require("express");
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoute from './routes/auth.route.js';


const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors()); // Allows cross-origin requests
app.use(morgan('dev')); // Show logs requests to the console
app.use(express.json());

app.use('/auth', authRoute);

// Error Handling
app.use((err, req, res, next) => {
  // console.log(err);
  res.status(err.code || 500).json({message: err.message || "Something Wrong!"});
})

app.listen(PORT, () => console.log(`Hello Server running on port ${PORT}`));