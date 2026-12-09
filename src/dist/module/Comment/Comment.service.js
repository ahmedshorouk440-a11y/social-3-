"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentServices = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dataBaseRepositry_1 = require("../../common/Repositry/dataBaseRepositry");
const model_1 = require("../../model");
const Excption_1 = require("../../common/Excption/Excption");
const post_service_1 = __importDefault(require("../post/post.service"));
class CommentServices {
    CommentRepositry;
    constructor() {
        this.CommentRepositry = new dataBaseRepositry_1.DataBaseRepositry(model_1.CommentModel);
    }
    async findCommentOrFail(commentId) {
        if (typeof commentId !== "string" || !mongoose_1.default.isValidObjectId(commentId)) {
            throw new Excption_1.BadRequestExcption("Invalid CommentId");
        }
        const comment = await this.CommentRepositry.findById({ id: commentId });
        if (!comment) {
            throw new Excption_1.NotFoundExcption("Comment Not Found");
        }
        return comment;
    }
    validateContent(content) {
        if (typeof content !== "string" || !content.trim()) {
            throw new Excption_1.BadRequestExcption("Content is required");
        }
        return content.trim();
    }
    async AddComment(postId, userId, body) {
        const content = this.validateContent(body?.content);
        const post = await post_service_1.default.getAccessiblePost(postId, userId);
        const comment = await this.CommentRepositry.create({
            content,
            postId: post._id,
            userId: new mongoose_1.default.Types.ObjectId(userId)
        });
        return { message: "Comment Added Successfully", comment };
    }
    async GetPostsComments(postId, userId) {
        const post = await post_service_1.default.getAccessiblePost(postId, userId);
        const comments = await this.CommentRepositry.findAll({
            filter: { postId: post._id },
            select: null
        }).sort({ createdAt: -1 }).populate('userId', 'FullName profileImage');
        return { count: comments.length, comments };
    }
    async GetCommentById(userId, commentId) {
        try {
            const comment = await this.findCommentOrFail(commentId);
            await post_service_1.default.getAccessiblePost(comment.postId.toString(), userId);
            await comment.populate('userId', 'FullName profileImage');
            return { comment };
        }
        catch (error) {
            throw error;
        }
    }
    async UpDateMyComment(commentId, userId, body) {
        const comment = await this.findCommentOrFail(commentId);
        if (comment.userId.toString() !== userId.toString()) {
            throw new Excption_1.UnauthrizedExption('You are not allowed to update this comment');
        }
        await post_service_1.default.getAccessiblePost(comment.postId.toString(), userId);
        comment.content = this.validateContent(body?.content);
        await comment.save();
        return { message: 'Comment updated successfully', comment };
    }
    async DeleteComment(commentId, userId) {
        const comment = await this.findCommentOrFail(commentId);
        const isCommentOwner = comment.userId.toString() === userId.toString();
        if (!isCommentOwner) {
            const post = await post_service_1.default.findPostOrFail(comment.postId.toString());
            const isPostOwner = post.userId.toString() === userId.toString();
            if (!isPostOwner) {
                throw new Excption_1.UnauthrizedExption("You are not allowed to delete this comment");
            }
        }
        await comment.deleteOne();
        return { message: 'Comment deleted successfully' };
    }
}
exports.CommentServices = CommentServices;
exports.default = new CommentServices;
