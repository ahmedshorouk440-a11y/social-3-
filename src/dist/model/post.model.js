"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = void 0;
const mongoose_1 = require("mongoose");
const Authanction_model_1 = require("./Authanction.model");
const postSchema = new mongoose_1.Schema({
    content: { type: String, required: true, trim: true, maxlength: 5000 },
    image: { type: String },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: Authanction_model_1.AuthModel, required: true },
}, {
    timestamps: true
});
postSchema.index({ userId: 1, createdAt: -1 });
exports.PostModel = (0, mongoose_1.model)('Post', postSchema);
