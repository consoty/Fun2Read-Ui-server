import { Schema } from "mongoose";
import mongoose from "mongoose";


const QuizesHistory=new Schema(
    {
       bookid:{
        type:Schema.Types.ObjectId,
        ref:"userbooks",
        required:true
       },
       Score:{
        type:String
       },
       CorrectAnswer:{
        type:String
       },
       quiz:{
        type:Schema.Types.ObjectId,
        ref:"quizes",
        required:true
       }
    }
)

const quizes=mongoose.model("quizes",Quizes)
export default quizes