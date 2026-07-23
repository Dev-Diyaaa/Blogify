const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://dee2dee09_db_user:Diya1234@cluster0.rioqrg2.mongodb.net/blogdb?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected!");
  })
  .catch((err) => {
    console.log(err);
  });