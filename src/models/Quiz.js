import { Schema } from "mongoose";
import mongoose from "mongoose";

const Quizes = new Schema({
  questions: [],

  userAnswers: [],   // ⭐ ADD THIS

  score: {           // ⭐ ADD THIS
    type: Number,
    default: 0
  },
  createdAt: {
  type: Date,
  default: Date.now
}
});


let quizes=mongoose.model("quizes",Quizes)
export default quizes