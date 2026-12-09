import { Types } from "mongoose"
export interface IPost{
content:string;
image?:string;
userId:Types.ObjectId;
createdAt?: Date;
updatedAt?: Date;
}

