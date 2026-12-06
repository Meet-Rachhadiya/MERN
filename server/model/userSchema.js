// User Schema means structure of document in database, means total field to store in database and type of them.

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
  // declaration of schema.
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
  },
  password: {
    type: String,
    require: true,
  },
  phone: {
    type: Number,
    require: true,
  },
  tokens: [
    {
      token: {
        type: String,
        require: true,
      },
    },
  ],
  list: [
    {
      type: mongoose.Types.ObjectId,
      ref: "List",
    },
  ],
});

userSchema.pre("save", async function (next) {
  console.log("Hi from inside pass hash..!");
  // in this function we will use this keyword so we can't use arrow fun.
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

//  creating user jwt token.
//  In app we have to check that user is logged in we have to show about page of that user not other one. for this we use jwt authentication.

userSchema.methods.generateAuthToken = async function () {
  try {
    // jwt.sign(payload, secretKey, [options, callback])  here payload is some unique key in collection like id.
    // secret key must contain 32 characters.
    let token = jwt.sign({ _id: this._id }, process.env.SECRET_KEY);
    this.tokens = this.tokens.concat({ token: token });
    await this.save();
    return token;
  } catch (error) {
    console.log(error);
  }
};

// creating collection in database.
// Syntax :-  mongoose.model( 'Name of collection', Schema )
const User = mongoose.model("User", userSchema);

module.exports = User; // exporting user to use in ui and other place.
