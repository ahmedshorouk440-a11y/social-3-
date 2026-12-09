"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = void 0;
const mongoose_1 = require("mongoose");
const CommentSchema = new mongoose_1.Schema({
    content: { type: String, required: true, trim: true, maxlength: 1000 },
    postId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Post', required: true },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'user', required: true }
}, { timestamps: true });
CommentSchema.index({ postId: 1, createdAt: -1 });
exports.CommentModel = (0, mongoose_1.model)("Comment", CommentSchema);
