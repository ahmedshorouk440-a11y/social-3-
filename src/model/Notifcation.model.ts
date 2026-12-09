
import mongoose from "mongoose";
import { INotifcation } from "../common/Interface/index";
import { NotificationTypeEnum } from "../common/Enums/Enum";



const NotifcationSchema = new mongoose.Schema<INotifcation>({
    notifaction_id:{
        type:String,
        required:true,
        unique:true,
        
    default: () => new mongoose.Types.ObjectId().toString(),
 
    },
    recipient_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    sender_id:{
        type :mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    type:{
        type:String,
        enum:Object.values(NotificationTypeEnum),
        required:true
    },
    target_id:{
        type:mongoose.Schema.ObjectId,
        required:true
    },
    is_read:{
        type:Boolean,
        default:false
    },
    created_at:{
        type:Date,
        default:Date.now
    }
})
export const NotifactionModel = mongoose.model<INotifcation>(
  "notifaction",
  NotifcationSchema  
)