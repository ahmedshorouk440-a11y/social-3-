

import mongoose from "mongoose";
import { IPost , IAuth, IFollow} from "../../common/Interface/index";
import { DataBaseRepositry } from "../../common/Repositry/dataBaseRepositry";
import { PostModel , AuthModel , FollowModel, CommentModel } from "../../model/index";
import { BadRequestExcption, NotFoundExcption } from "../../common/Excption/Excption";
import { positive } from "zod";

type CreatePostBody={
    content:string,
    image?:string
}
type UpdatePostBody={
    content?:string;
    image?:string
}
export class PostService{
    private PostRepositry :DataBaseRepositry<IPost>
    private AuthRepositry :DataBaseRepositry<IAuth>
    private FollowRepositry :DataBaseRepositry<IFollow>


    constructor(){
        this.PostRepositry = new DataBaseRepositry<IPost>(PostModel)
        this.AuthRepositry = new DataBaseRepositry<IAuth>(AuthModel)
        this.FollowRepositry = new DataBaseRepositry<IFollow>(FollowModel)
    }
    async findPostOrFail(postId:string){
        if(typeof postId !=="string" || !mongoose.isValidObjectId(postId)){
            throw new BadRequestExcption("Invalid Post Id")
        } 
        const post = await this.PostRepositry.findById({id: postId})
       if(!post){
        throw new NotFoundExcption("Post Not Found")
       }
       return post
    }
    async getAccessiblePost(PostId:string , currentUserId:string){
        const post = await this.findPostOrFail(PostId)
        const OwnerId = post.userId.toString();

        if(OwnerId === currentUserId.toString()) return post
        const owner = await this.AuthRepositry.findById({
            id:OwnerId,
            select:'isPrivate'
        });
        if(!owner){
            throw new NotFoundExcption('Post Not Found')
        }
        if(owner.isPrivate){
            const follow = await this.FollowRepositry.findOne({
                filter:{
                   followerId :currentUserId ,
                   followingId:OwnerId,
                   status:'accepted' 
                }
            });
            if(!follow){
                throw new NotFoundExcption('Post Not Found')
            }

        }
        return post
    }
    async AddPost(userId:string , body:CreatePostBody){
       const {content , image} = body ?? {}
       if(typeof content !== "string" || !content.trim()){
        throw new BadRequestExcption('Content is required')
       }
       if(image !== undefined && typeof image !=="string"){
         throw new BadRequestExcption("image must be a string")
       }
       const data:IPost={
        content:content.trim(),
        userId:new mongoose.Types.ObjectId(userId)

       }
       if(image !== undefined) data.image = image;
       const post = await this.PostRepositry.create(data)
       return {message :'Post Created Successfully' , post}

    }
   async GetAllMyPosts(userId:string){
    const posts = await this.PostRepositry.findAll({
        filter:{userId :new mongoose.Types.ObjectId(userId)},
        select:null,

    }).sort({ createdAt: -1 })
    return {count : posts.length , posts}
   }
   async GetPostById(PostId:string,CurrentUserId:string){
    try{
     if(typeof PostId !== "string" || !mongoose.isValidObjectId){
        throw new BadRequestExcption("Invalid PostId")
     }
     const post =await this.getAccessiblePost(PostId , CurrentUserId);
     await post.populate('userId')
     return {post}

     }catch(error){
      throw error
      }


   }
   async UpdateMyPost(PostId:string , userId:string ,body:UpdatePostBody ){
    const post = await this.findPostOrFail(PostId)
   
   if(post.userId.toString() !== userId.toString()){
    throw new BadRequestExcption('You are not allowed to update this post')

   }


  const {content , image} = body ?? {};
  if(content === undefined && image === undefined){
    throw new BadRequestExcption("NoThing To Update")
  }
  if(content !== undefined){
    if(typeof content !== "string" || !content.trim()){
        throw new BadRequestExcption("Content can not be empty")
    }
    post.content = content.trim();
  }
  if(image !== undefined){
    if(typeof image !=="string"){
        throw new BadRequestExcption('image must be a string')

    }
    post.image = image
  }
  await post.save();
  return {message : "Post Updated Successfully" , post}
   }
   async DeletePost(userId:string, postId:string){
 try{
   const post = await this.findPostOrFail(postId)
   if(post.userId.toString() !== userId.toString()){
    throw new BadRequestExcption("You are not allowed to delete this post")
   }
   await CommentModel.deleteMany({postId:post._id})
   await post.deleteOne();
   return {message: "Post deleted successfully"}
 } catch(error){
  throw error
 }
   }












}

export default new PostService