
import {Types} from 'mongoose'
export interface INotifcation{
    notifaction_id:string;
    recipient_id:Types.ObjectId;
    sender_id:Types.ObjectId;
    type:string;
    target_id:Types.ObjectId;
    is_read:boolean;
    created_at:Date;
}