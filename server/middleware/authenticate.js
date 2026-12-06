// cookie-parser is use to send cookie of front-end to back-end.
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");


const Authenticate = async (req, res, next) => {
  try {
    const token = req.cookies.jwtoken;
    const verifyToken = jwt.verify(token, process.env.SECRET_KEY);

    const rootUser = await User.findOne({
      _id: verifyToken._id,
      "tokens.token": token,
    });

    if (!rootUser) {
      throw new Error("User Not found..!");
    }

    req.token = token;
    req.rootUser = rootUser;
    req.userID = rootUser._id;

    next();
  } catch (error) {
    res.status(401).send("Unauthorized User: Token not found");
    console.log("Authenticate ka error-->", error);
  }
};

module.exports = Authenticate;
