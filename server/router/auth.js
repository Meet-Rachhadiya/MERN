// we will pass every router for the backend part.
// If the user is new and he comes for first time for registration the email of user will must be unique.
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("../db/conn");
const User = require("../model/userSchema");
const List = require("../model/listSchema");
const Authenticate = require("../middleware/authenticate");

// router.get("/", (req, res) => {
//   res.send("Hello from the router page");
// });

// req.body will give the data which will user enter in register page
// Status code 422 means unprocessable entry.

// using promises:-

router.post("/register", (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password || !phone) {
    return res.status(422).json({ error: "Plz fill all the fields..!" });
  }

  User.findOne({ email: email }) // here first is field from database and second is that email which user will fill time of registration.
    .then((userExists) => {
      if (userExists) {
        return res.status(422).json({
          error: "This email already exists. Please choose another Email.",
        });
      }

      const user = new User({ name, email, password, phone }); // here both key and value are same so don't need to write both like name:name, email:email etc..
      // Now we have to store the value of user into the database by save method. It will return us a promise.
      // Hashing password with bcrypt.js after user enters data and before storing it in database. means it is middleware.
      user
        .save()
        .then(() => {
          res.status(201).json({ message: "User Registration Successful..!" });
        })
        .catch(() => {
          res.status(500).json({ error: "User Registration Failed..!" }); // 500 is database error.
        });
    })
    .catch((error) => console.log(error));
});

/*
 Using async-await

router.post("/register", async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password || !phone) {
    return res.status(422).json({ error: "Plz fill all the fields..!" });
  }
  try {
    const userExists = await User.findOne({ email: email }); // here first is field from database and second is that email which user will fill time of registration.
    if (userExists) {
      return res.status(422).json({
        error: "This email already exists. Please choose another Email.",
      });
    }

    const user = new User({ name, email, password, phone }); // here both key and value are same so don't need to write both like name:name, email:email etc..
    // Now we have to store the value of user into the database by save method. It will return us a promise.
    await user.save();

    res.status(201).json({ message: "User Registration Successful..!" });
  } catch (error) {
    console.log(error);
  }
});

*/

/*
// Login Route
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(422).json({ error: "Plz fill all the fields..!" });
  }

  User.findOne({ email: email })
    .then((userLogin) => {
      console.log(userLogin);
      // now we have to check that password when user register and password when he entered for login is same or not.
      // For this we have compare method in bcryptjs. .compare(password while user register, password which user enter for login)
      bcrypt
        .compare(password, userLogin.password)
        .then((isMatch) => {
          console.log("Pass-->", userLogin.password);
          console.log("isMatch-->", isMatch);
          if (!isMatch) {
            return res.json({ error: "Something went wrong..!" });
          } else if (isMatch) {
            return res.json({ message: "User login successfully.." });
          }
        })
        .catch((error) => console.log(error));
    })
    .catch((error) => console.log(error));
});
*/

// Login Route:-

router.post("/sign-in", async (req, res) => {
  try {
    let token;
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Plz fill all the fields..!" });
    }
    // now we have to check that password when user register and password when he entered for login is same or not.
    // For this we have compare method in bcryptjs. .compare(password while user register, password which user enter for login)
    const userLogin = await User.findOne({ email: email });
    if (userLogin) {
      const isMatch = bcrypt.compare(password, userLogin.password);
      token = await userLogin.generateAuthToken();
      console.log("token--->", token);

      // store the token in the cookie.
      res.cookie("jwtoken", token, {
        expires: new Date(Date.now() + 86400000),
        httpOnly: true,
      });

      if (!isMatch) {
        res.status(400).json({ error: "Invalid password..!" });
      } else {
        res.status(200).json({ message: "User login successfully..!" });
      }
    } else {
      res.status(400).json({ error: "Invalid Email..!" });
    }
  } catch (error) {
    console.log(error);
  }
});

// Todos Route:-
// Create Todos:-
router.post("/todos", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existsUser = await User.findOne({ email });
    if (existsUser) {
      const list = new List({ title, body, user: existsUser });
      await list
        .save()
        .then(() => res.status(201).json({ message: "List created..!" }));
      existsUser.list.push(list);
      existsUser.save();
    }
  } catch (error) {
    console.log(error);
  }
});

// Update Todos:-
router.put("/updateTodos/:id", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existsUser = await User.findOne({ email });
    if (existsUser) {
      const list = await List.findByIdAndUpdate(req.params.id, { title, body });
      list
        .save()
        .then(() => res.status(200).json({ message: "Task Updated..!" }));
    }
  } catch (error) {
    console.log(error);
  }
});

// Delete Todos:-
router.delete("/deleteTodos/:id", async (req, res) => {
  try {
    const { email } = req.body;
    const existsUser = await User.findOneAndUpdate(
      { email },
      { $pull: { list: req.params.id } }
    );
    if (existsUser) {
      await List.findByIdAndDelete(req.params.id).then(() =>
        res.status(200).json({ message: "Task Deleted..!" })
      );
    }
  } catch (error) {
    console.log(error);
  }
});

// Get Todos:-
router.get("/getTodos/:id", async (req, res) => {
  const list = await List.find({ user: req.params.id }).sort({ createdAt: -1 });
  if (list.length !== 0) {
    res.status(200).json({ list: list });
  } else {
    res.status(200).json({ message: "No Task Added..!" });
  }
});

router.get("/about", Authenticate, (req, res) => {
  res.send(req.rootUser);
});

router.get("/getData", Authenticate, (req, res) => {
  res.send(req.rootUser);
});

router.get("/logout", (req, res) => {
  console.log("Hello logout page");
  res.clearCookie("jwtoken", { path: "/" });
  res.status(200).send("User Logout successful");
});

module.exports = router;
