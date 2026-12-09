
import mongoose from "mongoose";
import { DataBaseRepositry } from "../../common/Repositry/dataBaseRepositry";
import { INotifcation } from "../../common/Interface";
import { NotifactionModel } from "../../model";
import { BadRequestExcption, NotFoundExcption } from "../../common/Excption/Excption";
import { NotificationTypeEnum } from "../../common/Enums/Enum";
import { count } from "rxjs";


export class NotificationService {
    private NotifcationRepositry:DataBaseRepositry<INotifcation>;


    constructor(){
        this.NotifcationRepositry = new DataBaseRepositry<INotifcation>(NotifactionModel)
    }
    async CreateNotifcation(senderId:string,recipientId:string,type:string, targetId:string){
      if(typeof recipientId !== "string" || !mongoose.isValidObjectId(recipientId)){
        throw new BadRequestExcption("Invalid recipientId")
      }
      if(typeof targetId !== "string" || !mongoose.isValidObjectId(targetId)){
        throw new BadRequestExcption("Invalid targetId")
      }
      if(typeof senderId !== "string" || !mongoose.isValidObjectId(senderId)){
        throw new BadRequestExcption("Invalid senderId")
      }
      if(!Object.values(NotificationTypeEnum).includes(type)){
        throw new BadRequestExcption("Invalid Notification Type")
      }
      if(senderId === recipientId) return null
     return await this.NotifcationRepositry.create({
        sender_id:new mongoose.Types.ObjectId(senderId),
        recipient_id:new mongoose.Types.ObjectId(recipientId),
        type,
        target_id:new mongoose.Types.ObjectId(targetId)
     })



    }
    async GetMyNofication(userId:string){
        if(typeof userId !== "string" || !mongoose.isValidObjectId(userId)){
            throw new BadRequestExcption("Invalid recipientId")
        }
        const notification = await this.NotifcationRepositry.findAll({
            filter:{recipient_id:userId},
            select:null,
            populate:{path :'sender_id' , select:'FullName profileImage' }
        })
        return {count : notification.length , notification}
    }
    async GetUnReadNotification(userId:string){
        if(typeof userId !== "string" || !mongoose.isValidObjectId(userId)){
            throw new BadRequestExcption("Invalid userId")

        }
        const unread = await this.NotifcationRepositry.findAll({
           filter:{recipient_id:userId , is_read:false},
            select:null
        });
        return {unreadCount :unread.length }

    }
   async MarkAsRead(userId: string, notificationId: string) {

    if (
        typeof notificationId !== "string" ||
        !mongoose.isValidObjectId(notificationId)
    ) {
        throw new BadRequestExcption("Invalid notification id");
    }

    const notification = await this.NotifcationRepositry.findOne({
        filter: {
            _id: notificationId,
            recipient_id: userId
        }
    });

    if (!notification) {
        throw new NotFoundExcption("Notification not found");
    }

    const notifications = await this.NotifcationRepositry.updateOne({
        filter: {
            _id: notificationId,
            recipient_id: userId
        },
        update: {
            $set: {
                is_read: true
            }
        }
    });

    return notifications;
}
async DeleteNotification(userId:string , notificationId:string){
    if(typeof notificationId !== "string" || !mongoose.isValidObjectId(notificationId)){
        throw new BadRequestExcption("Invalid notificationId")
    }
    const notification = await this.NotifcationRepositry.findOneAndDelete({
       filter: { _id: notificationId, recipient_id: userId }
    })
    if(!notification) throw new NotFoundExcption("Notification Not Found")
        return {message :"Notification deleted"}
}

async MakeAllNotificationRead(userId:string){
    if(typeof userId !== "string" || !mongoose.isValidObjectId(userId)){
        throw new BadRequestExcption("Invalid UserId")
    }
    const data = await this.NotifcationRepositry.updateMany({
    filter: { recipient_id: new mongoose.Types.ObjectId(userId), is_read: false },
    update: { is_read: true },
  });
  return {message: "All notifications marked as read"}

    
    
}
}




export default new NotificationService()