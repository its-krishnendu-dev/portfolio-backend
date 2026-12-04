import Rating from "../models/rating.model.js";

// Submit a new rating
const createRating = async (req, res) => {
  try {
    const { name, rating, comment } = req.body;

    // Validate rating
    if (
      rating === undefined ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a rating between 1 and 5.",
      });
    }

    // Validate visitor name
    if (name !== undefined && typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name must be text.",
      });
    }

    const visitorName = name?.trim() || "Anonymous Visitor";

    if (visitorName.length > 40) {
      return res.status(400).json({
        success: false,
        message: "Name cannot exceed 40 characters.",
      });
    }

    // Validate comment
    if (comment !== undefined && typeof comment !== "string") {
      return res.status(400).json({
        success: false,
        message: "Comment must be text.",
      });
    }

    const visitorComment = comment?.trim() || "";

    if (visitorComment.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot exceed 500 characters.",
      });
    }

    // Save rating in MongoDB
    const newRating = await Rating.create({
      name: visitorName,
      rating: Number(rating),
      comment: visitorComment,
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for your feedback!",
      data: newRating,
    });
  } catch (error) {
    console.error("Create Rating Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to submit rating.",
    });
  }
};

// Get all ratings and rating statistics
const getRatings = async (req, res) => {
  try {
    // Calculate average rating and total ratings
    const statistics = await Rating.aggregate([
      {
        $group: {
          _id: null,
          totalRatings: { $sum: 1 },
          averageRating: { $avg: "$rating" },
        },
      },
    ]);

    // Get the latest 50 reviews
    const reviews = await Rating.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select("name rating comment createdAt");

    const stats = statistics[0] || {
      totalRatings: 0,
      averageRating: 0,
    };

    return res.status(200).json({
      success: true,
      data: {
        totalRatings: stats.totalRatings,
        averageRating: Number(stats.averageRating.toFixed(1)),
        reviews,
      },
    });
  } catch (error) {
    console.error("Get Ratings Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch ratings.",
    });
  }
};

export { createRating, getRatings };
