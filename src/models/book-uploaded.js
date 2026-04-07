import { model, Schema } from "mongoose";
import mongoose from "mongoose";

const bookuploadedscema=new Schema(
    {   
        bookName:{
            type:String,
            require:true
        },
        bookurl:{
            type:String,
            require:true
        },
        owner:{
            type:Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    },
    {
        timestamps:true
    }
)

const userbooks=mongoose.model("userbooks",bookuploadedscema)
export default userbooks


