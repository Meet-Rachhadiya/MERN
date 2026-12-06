const dotenv = require("dotenv"); // secure the project
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const app = express();
const port = 8000;

const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(cors());
const corsOrigin = {
  origin: "http://localhost:3000",
  methods: "GET, POST,PUT, DELETE, PATCH, HEAD",
  credential: true,
};

dotenv.config({ path: "./config.env" }); // access the env file. Write in app.js file than access it in any file

require("./db/conn");

const User = require("./model/userSchema");
const List = require("./model/listSchema");


app.use(express.json()); //  Data coming from api is in form of json. It will convert data into object.
// Link our router file to make route easy.  It will display auth.js in main route because ot follow top to bottom rule.
app.use(require("./router/auth"));

// MiddleWare: - middleware check that user is login or new user. If user is not logged in then app will not show him other details till user don't log in.
//            Middleware execute after redirecting on page and before rendering the components.

const middleware = (req, res, next) => {
  console.log("I am middleware");
  next(); // If we don't give next then page will load for infinite times where we use middleware.
};

app.get("/", middleware, (req, res) => {
  // declaration of middleware.
  res.send("Hello World!");
});

app.get("/contact", (req, res) => {
  // declaration of middleware.
  res.send("Hello Again Contact!");
  res.send("Hello Contact!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
