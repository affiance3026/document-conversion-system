const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    originalName: {
      type: String,
    },

    fileName: {
      type: String,
    },

    type: {
      type: String,
      enum: ["uploaded", "converted"],
    },

    path: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);