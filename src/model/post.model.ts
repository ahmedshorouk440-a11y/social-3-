
import { Schema , model } from "mongoose"
import { IPost } from "../common/Interface/PostInterface"
import { AuthModel } from "./Authanction.model"



const postSchema = new Schema<IPost>(
    {
    content:{type:String,required:true , trim:true , maxlength:5000},
    image:{type:String},
    userId:{type:Schema.Types.ObjectId , ref:AuthModel , required:true},
    },{
        timestamps:true
    }
)
postSchema.index({userId:1 , createdAt:-1})
export const PostModel = model<IPost>('Post' , postSchema)