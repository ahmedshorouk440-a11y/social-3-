import { model, Schema } from "mongoose";
import { IComment } from "../common/Interface/index";

const CommentSchema = new Schema<IComment>(
    {
content:{type:String , required:true , trim:true , maxlength:1000},
postId:{ type:Schema.Types.ObjectId , ref:'Post' , required:true},
userId:{type:Schema.Types.ObjectId , ref:'user' , required:true}

    },{timestamps:true}
)
CommentSchema.index({postId:1 , createdAt:-1})
export const CommentModel = model<IComment>("Comment" , CommentSchema)