const mongoose = require('mongoose');
const DB = process.env.DATABASE; // to access any variable in env file then wite process.env.{field name}

mongoose
  .connect(DB)
  .then(() => {
    console.log("Connection Successful..!");
  })
  .catch((error) => {
    console.log("Connection Failed--->", error);
  });