"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dataBaseRepositry_1 = require("../../common/Repositry/dataBaseRepositry");
const index_1 = require("../../model/index");
const Excption_1 = require("../../common/Excption/Excption");
class PostService {
    PostRepositry;
    AuthRepositry;
    FollowRepositry;
    constructor() {
        this.PostRepositry = new dataBaseRepositry_1.DataBaseRepositry(index_1.PostModel);
        this.AuthRepositry = new dataBaseRepositry_1.DataBaseRepositry(index_1.AuthModel);
        this.FollowRepositry = new dataBaseRepositry_1.DataBaseRepositry(index_1.FollowModel);
    }
    async findPostOrFail(postId) {
        if (typeof postId !== "string" || !mongoose_1.default.isValidObjectId(postId)) {
            throw new Excption_1.BadRequestExcption("Invalid Post Id");
        }
        const post = await this.PostRepositry.findById({ id: postId });
        if (!post) {
            throw new Excption_1.NotFoundExcption("Post Not Found");
        }
        return post;
    }
    async getAccessiblePost(PostId, currentUserId) {
        const post = await this.findPostOrFail(PostId);
        const OwnerId = post.userId.toString();
        if (OwnerId === currentUserId.toString())
            return post;
        const owner = await this.AuthRepositry.findById({
            id: OwnerId,
            select: 'isPrivate'
        });
        if (!owner) {
            throw new Excption_1.NotFoundExcption('Post Not Found');
        }
        if (owner.isPrivate) {
            const follow = await this.FollowRepositry.findOne({
                filter: {
                    followerId: currentUserId,
                    followingId: OwnerId,
                    status: 'accepted'
                }
            });
            if (!follow) {
                throw new Excption_1.NotFoundExcption('Post Not Found');
            }
        }
        return post;
    }
    async AddPost(userId, body) {
        const { content, image } = body ?? {};
        if (typeof content !== "string" || !content.trim()) {
            throw new Excption_1.BadRequestExcption('Content is required');
        }
        if (image !== undefined && typeof image !== "string") {
            throw new Excption_1.BadRequestExcption("image must be a string");
        }
        const data = {
            content: content.trim(),
            userId: new mongoose_1.default.Types.ObjectId(userId)
        };
        if (image !== undefined)
            data.image = image;
        const post = await this.PostRepositry.create(data);
        return { message: 'Post Created Successfully', post };
    }
    async GetAllMyPosts(userId) {
        const posts = await this.PostRepositry.findAll({
            filter: { userId: new mongoose_1.default.Types.ObjectId(userId) },
            select: null,
        }).sort({ createdAt: -1 });
        return { count: posts.length, posts };
    }
    async GetPostById(PostId, CurrentUserId) {
        try {
            if (typeof PostId !== "string" || !mongoose_1.default.isValidObjectId) {
                throw new Excption_1.BadRequestExcption("Invalid PostId");
            }
            const post = await this.getAccessiblePost(PostId, CurrentUserId);
            await post.populate('userId');
            return { post };
        }
        catch (error) {
            throw error;
        }
    }
    async UpdateMyPost(PostId, userId, body) {
        const post = await this.findPostOrFail(PostId);
        if (post.userId.toString() !== userId.toString()) {
            throw new Excption_1.BadRequestExcption('You are not allowed to update this post');
        }
        const { content, image } = body ?? {};
        if (content === undefined && image === undefined) {
            throw new Excption_1.BadRequestExcption("NoThing To Update");
        }
        if (content !== undefined) {
            if (typeof content !== "string" || !content.trim()) {
                throw new Excption_1.BadRequestExcption("Content can not be empty");
            }
            post.content = content.trim();
        }
        if (image !== undefined) {
            if (typeof image !== "string") {
                throw new Excption_1.BadRequestExcption('image must be a string');
            }
            post.image = image;
        }
        await post.save();
        return { message: "Post Updated Successfully", post };
    }
    async DeletePost(userId, postId) {
        try {
            const post = await this.findPostOrFail(postId);
            if (post.userId.toString() !== userId.toString()) {
                throw new Excption_1.BadRequestExcption("You are not allowed to delete this post");
            }
            await index_1.CommentModel.deleteMany({ postId: post._id });
            await post.deleteOne();
            return { message: "Post deleted successfully" };
        }
        catch (error) {
            throw error;
        }
    }
}
exports.PostService = PostService;
exports.default = new PostService;
