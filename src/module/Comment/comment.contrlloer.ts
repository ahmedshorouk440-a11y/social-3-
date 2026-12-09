
import { Router } from "express";
import { IReq } from "../../common/Interface/index";
import type{Response , Request , NextFunction} from 'express'
import { auth } from "../../middleware/Auth.middle";
import CommentServices from './Comment.service'
import { SuccessResponce } from "../../common/Responce/Responce";
import { NotFoundExcption } from "../../common/Excption/Excption";

const router:Router = Router()

router.post("/AddComment/:postId" , auth , async(req:IReq ,res:Response , next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrization")
    let data = await CommentServices.AddComment(req.params.postId as string,req.userId , req.body)
    SuccessResponce({res, data , message:"Done"})
    }catch(error){
  next(error)
    }
})
router.get("/GetPostsComments/:postId" , auth , async(req:IReq, res:Response, next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrization")
    let data = await CommentServices.GetPostsComments(req.userId ,req.params.postId as string)
    SuccessResponce({res, data , message:"Done"})
    }catch(error){
    next(error)
    }
})
router.get("/GetCommentById/:commentId" , auth , async(req:IReq , res:Response , next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrization")
    let data = await CommentServices.GetCommentById(req.userId, req.params.commentId as string)
    SuccessResponce({res, data , message:"Done"})
    }catch(error){
      next(error)
    }
})
router.patch("/UpDateMyComment/:commentId" , auth , async(req:IReq, res:Response,next:NextFunction )=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrized")
      let data = await CommentServices.UpDateMyComment(req.userId , req.params.commentId as string , req.body)
      SuccessResponce({res, data , message:"Done"})
    }catch(error){
     next(error)
    }
})
router.delete("/DeleteComment/:commentId" , auth , async(req:IReq, res:Response , next:NextFunction )=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrized")
      let data = await CommentServices.DeleteComment(req.userId , req.params.commentId as string)
      SuccessResponce({res, data , message :"Done"})
    }catch(error){
         next(error)
    }
})

export default router