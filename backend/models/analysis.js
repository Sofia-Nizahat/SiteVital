import mongoose from "mongoose";
const analysisSchema= new mongoose.Schema({
  userId: {type:  mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  repo: String,
  suggestions: String,
  createdAt: { type: Date, default:  Date.now}
});

const analysisModel= mongoose.model("Analysis", analysisSchema);

export default mongoose.model("Analysis", analysisSchema);