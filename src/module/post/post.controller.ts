
import { Router} from 'express'
import type{Request , Response , NextFunction} from 'express'
import PostServics from './post.service'
import { SuccessResponce } from '../../common/Responce/Responce'
import { auth } from '../../middleware/Auth.middle'
import { IReq } from '../../common/Interface'
import { NotFoundExcption } from '../../common/Excption/Excption'
const router:Router = Router()

router.post("AddPost" , auth,async(req:IReq, res:Response, next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("Unauthorized")
      let data = await PostServics.AddPost(req.userId,req.body)
      SuccessResponce({res, data , message:"Done"})
    }catch(error){
   next(error)
    }
})
router.get("/GetAllMyPosts" , auth , async(req:IReq, res:Response , next:NextFunction)=>{
 try{
    if(!req.userId) throw new NotFoundExcption("Unauthrized")
  let data = await PostServics.GetAllMyPosts(req.userId)
SuccessResponce({res, data , message:"Done"})
 }catch(error){
 next(error)
 }
}) 
router.get("/GetPostById/:id" ,auth , async(req:IReq, res:Response , next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthorized")
     let data = await PostServics.GetPostById(req.params.id as string,req.userId)
    SuccessResponce({res , data , message:"Done"})
    }catch(error){
      next(error)
    }
} )
router.patch("/UpdateMyPost/:id" , auth , async(req:IReq , res:Response , next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrized")
   let data = await PostServics.UpdateMyPost(req.userId , req.params.id as string , req.body)
   SuccessResponce({res , data , message :"Done"})
    }catch(error){
  next(error)
    }
})

router.delete("/DeleteMyPost/:PostId" , auth , async(req:IReq , res:Response , next:NextFunction)=>{
    try{
        if(!req.userId) throw new NotFoundExcption("UnAuthrized")
  let data = await PostServics.DeletePost(req.userId , req.params.id as string)
    }catch(error){
    next(error)
    }
})

export default router