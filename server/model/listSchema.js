const mongoose = require("mongoose");
const listSchema = new mongoose.Schema({
  title: {
    type: String,
    require: true,
  },
  body: {
    type: String,
    require: true,
  },
  user: [
    {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
  ],
});

const List = mongoose.model("List", listSchema);

module.exports = List; // exporting user to use in ui and other place.
