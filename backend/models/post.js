const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  likes: {
    type: Array,
    default: [],
  },

  comments: {
    type: Array,
    default: [],
  },

},
{ timestamps: true }

);

module.exports = mongoose.model("Post", PostSchema);