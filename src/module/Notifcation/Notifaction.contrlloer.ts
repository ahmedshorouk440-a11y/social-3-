
import { Router } from "express";
import type {  Response , NextFunction } from "express";
import { IReq } from "../../common/Interface";
import { NotFoundExcption } from "../../common/Excption/Excption";
import notificationService from './Notifaction.service'
import { SuccessResponce } from "../../common/Responce/Responce";
import { auth } from "../../middleware/Auth.middle";

const router = Router()




router.post("/AddNotifcation" ,auth ,async(req:IReq, res:Response, next:NextFunction)=>{
    try{
     if(!req.userId) throw new NotFoundExcption("UnAuthrized")
     const {recipient_id, type, target_id} = req.body
      const data = await notificationService.CreateNotifcation(req.userId , recipient_id , type , target_id)
      SuccessResponce({res, data , message:"Notification created"})
    
    }catch(error){
        next(error)

    }
})
router.get("/GetMyNotifcation" , auth , async(req:IReq, res:Response, next:NextFunction)=>{
    try{
    if(!req.userId) throw new NotFoundExcption("UnAuthrized")
     let data = await notificationService.GetMyNofication(req.userId)
    SuccessResponce({res, data , message:"My Notification"})

    }catch(error){
    next(error)
    }
})
router.get("/GetUnReadNotification" , auth , async(req:IReq , res:Response , next:NextFunction)=>{
    try{
     if(!req.userId) throw new NotFoundExcption("UnAuthrized")
        const data = await notificationService.GetUnReadNotification(req.userId)
       SuccessResponce({res , data , message:"Done"})
    }catch(error){
     next(error)
    }
})
router.patch("/MarkAsRead/:notificationId" , auth , async(req:IReq , res:Response, next:NextFunction)=>{
    try{
   if(!req.userId) throw new NotFoundExcption("UnAuthrized")
    const data = await notificationService.MarkAsRead(req.userId , req.params.notificationId as string)
   SuccessResponce({res, data , message:"Done"})
    }catch(error){
  next(error)
    }
})

router.delete("/DeleteNotification/:notificationId" , auth , async(req:IReq, res:Response, next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrized")
   let data = await notificationService.DeleteNotification(req.userId , req.params.notificationId as string)
   SuccessResponce({res, data , message:"Done"})
    }catch(error){
       next(error)
    }
})
router.patch("/MakeAllNotificationRead" , auth , async(req:IReq, res:Response ,next:NextFunction)=>{
    try{
     if(!req.userId) throw new NotFoundExcption("Unauthrized")
        const data = await notificationService.MakeAllNotificationRead(req.userId)
    SuccessResponce({res, data , message:"Done"})
    }catch(error){
     next(error)
    }

})

export default router