import mongoose from "mongoose";

// Define the rating schema
const ratingSchema = new mongoose.Schema(
  {
    // Visitor's name (optional)
    name: {
      type: String,
      trim: true,
      maxlength: 40,
      default: "Anonymous Visitor",
    },

    // Visitor's star rating (1 to 5)
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    // Optional visitor comment
    comment: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

// Create and export Rating model
const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;
