const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    Author: {
      type: String,
      required: true
    },
    genre: {
      type: String
    },
    totalCopies: {
      type: Number,
      required: true,
      min: 0
    },
    availableCopies: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
