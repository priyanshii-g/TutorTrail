const mongoose=require("mongoose");
const User=require("./users.js");
const Batch=require("./batches.js");
const Review=require("./reviews.js");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category:{
    type: String,
    required: true,
  },
  instructor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    /*required: true,*/
},
  batches: {
    type: [ { type: mongoose.Schema.Types.ObjectId, ref: "Batch" } ],
    /*validate:{
        validator: function(v){
            return Array.isArray(v) && v.length>0;
        },
        message: "A course must have atleast one batch!",
    },
    required: true,*/
  },
  images:[String],
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review"
  }],
  fees:{
    type: Number,
    required:true,
  },
  averageRating: { type: Number, default: 0 } 
});

module.exports=mongoose.model("Course",courseSchema);