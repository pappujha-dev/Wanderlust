// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//     title: {
//         type: String,
//         required: true,
//     },
//     description: String,
//     image: {
//             type: String,
//             default: "https://images.pexels.com/photos/37939894/pexels-photo-37939894.jpeg",
//             set: (v) =>
//                 v === ""
//                     ? "https://images.pexels.com/photos/37939894/pexels-photo-37939894.jpeg"
//                     : v,
//     },
//     price: Number,
//     location: String,
//     country: String,
// });

// const Listing = mongoose.model("listing", listingSchema);
// module.exports = Listing;

// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const imageSchema = new Schema(
//   {
//     filename: String,
//     url: String,
//   },
//   { _id: false }
// );

// const listingSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   description: String,
//   image: imageSchema,
//   price: Number,
//   location: String,
//   country: String,
// });

// const Listing = mongoose.model("listing", listingSchema);

// module.exports = Listing;






const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  description: String,

  image: {
    url: String,
    filename: String
  },

  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review"
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry: {    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }}
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if(listing){
  await Review.deleteMany({_id : {$in: listing.reviews}});
  }
});

const Listing = mongoose.model("listing", listingSchema);
module.exports = Listing;
