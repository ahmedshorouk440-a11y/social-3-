
import { Types } from "mongoose";



export interface IComment{
    content:string;
    postId:Types.ObjectId;
    userId:Types.ObjectId;
    createdAt?: Date;
  updatedAt?: Date;


}