
import mongoose from "mongoose";
import { IComment } from "../../common/Interface/index";
import { DataBaseRepositry } from "../../common/Repositry/dataBaseRepositry";
import { CommentModel } from "../../model";
import { BadRequestExcption, NotFoundExcption, UnauthrizedExption } from "../../common/Excption/Excption";
import postService from "../post/post.service";

type CommentBody ={
    content:string
}
export class CommentServices{
    private CommentRepositry: DataBaseRepositry<IComment>


    constructor(){
        this.CommentRepositry = new DataBaseRepositry<IComment>(CommentModel)
    }


     private async findCommentOrFail(commentId:string){
        if(typeof commentId !== "string" || !mongoose.isValidObjectId(commentId)){
          throw new BadRequestExcption("Invalid CommentId")

        }
        const comment = await this.CommentRepositry.findById({id:commentId})
        if(!comment){
            throw new NotFoundExcption("Comment Not Found")
        }
        return comment
     }
     private validateContent(content:unknown):string{
        if(typeof content !== "string" || !content.trim()){
            throw new BadRequestExcption("Content is required")
        }
        return content.trim()
     }

    async AddComment(postId:string , userId:string ,body:CommentBody ){
        const content = this.validateContent(body?.content)

        const post = await postService.getAccessiblePost(postId , userId)
        const comment = await this.CommentRepositry.create({
           content, 
           postId:post._id,
           userId:new mongoose.Types.ObjectId(userId) 
        })
        return {message :"Comment Added Successfully" , comment}
    }

      async GetPostsComments(postId:string , userId:string ){
        const post = await postService.getAccessiblePost(postId , userId)
      
     const comments = await this.CommentRepositry.findAll({
        filter:{ postId: post._id },
        select:null
     }).sort({ createdAt: -1 }).populate('userId', 'FullName profileImage')

     return {count:comments.length , comments}

    
    }


  async GetCommentById(userId:string , commentId:string){
    try{
    
        const comment = await this.findCommentOrFail(commentId)
        await postService.getAccessiblePost(comment.postId.toString() , userId)
         await comment.populate('userId' ,'FullName profileImage' )
         return {comment}
    }catch(error){
      throw error
    }

  }
  async UpDateMyComment(commentId:string , userId:string , body:CommentBody){
    const comment = await this.findCommentOrFail(commentId)
  if(comment.userId.toString() !== userId.toString()){
          throw new UnauthrizedExption('You are not allowed to update this comment');

  }
  await postService.getAccessiblePost(comment.postId.toString() , userId)
    comment.content = this.validateContent(body?.content);
    await comment.save()
    return {message: 'Comment updated successfully', comment}


}
async DeleteComment(commentId:string , userId:string){
    const comment = await this.findCommentOrFail(commentId)
    const isCommentOwner = comment.userId.toString()=== userId.toString()
   if(!isCommentOwner){
    const post = await postService.findPostOrFail(comment.postId.toString())
const isPostOwner = post.userId.toString()=== userId.toString()
  if (!isPostOwner){
    throw new UnauthrizedExption("You are not allowed to delete this comment")
  }

}
await comment.deleteOne()
 return { message: 'Comment deleted successfully' };

}


    
}
export default new CommentServices