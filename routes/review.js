const express = require("express");
const router = express.Router({ mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middlewares.js");

const reviewController = require("../controllers/reviews.js");

//Post Review Route
// Post Review Route
router.post(
    "/:id/reviews",
    isLoggedIn,
    (req, res, next) => {
        if (Number(req.body.review.rating) === 0) {
            req.body.review.rating = 1;
        }
        next();
    },
    validateReview,
    wrapAsync(reviewController.createReview)
);

// Delete Review Route
router.delete(
    "/:id/reviews/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;