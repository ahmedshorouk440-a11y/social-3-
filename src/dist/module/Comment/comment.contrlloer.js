"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Auth_middle_1 = require("../../middleware/Auth.middle");
const Comment_service_1 = __importDefault(require("./Comment.service"));
const Responce_1 = require("../../common/Responce/Responce");
const Excption_1 = require("../../common/Excption/Excption");
const router = (0, express_1.Router)();
router.post("/AddComment/:postId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrization");
        let data = await Comment_service_1.default.AddComment(req.params.postId, req.userId, req.body);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetPostsComments/:postId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrization");
        let data = await Comment_service_1.default.GetPostsComments(req.userId, req.params.postId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetCommentById/:commentId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrization");
        let data = await Comment_service_1.default.GetCommentById(req.userId, req.params.commentId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.patch("/UpDateMyComment/:commentId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await Comment_service_1.default.UpDateMyComment(req.userId, req.params.commentId, req.body);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.delete("/DeleteComment/:commentId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await Comment_service_1.default.DeleteComment(req.userId, req.params.commentId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
