const mongoose=require("mongoose");

const batchSchema = new mongoose.Schema({
  batchName: String,
  startDate: {
    type: Date,
    required: true,
  },
  endDate: Date,
  time: String,
  mode: { type: String, enum: ['online', 'offline', 'hybrid'], required: true, },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], required: true, },
  enrollmentLink: String,
  notes: String
});

module.exports=mongoose.model("Batch",batchSchema);