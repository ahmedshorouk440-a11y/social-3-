"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const post_service_1 = __importDefault(require("./post.service"));
const Responce_1 = require("../../common/Responce/Responce");
const Auth_middle_1 = require("../../middleware/Auth.middle");
const Excption_1 = require("../../common/Excption/Excption");
const router = (0, express_1.Router)();
router.post("AddPost", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("Unauthorized");
        let data = await post_service_1.default.AddPost(req.userId, req.body);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetAllMyPosts", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("Unauthrized");
        let data = await post_service_1.default.GetAllMyPosts(req.userId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetPostById/:id", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthorized");
        let data = await post_service_1.default.GetPostById(req.params.id, req.userId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.patch("/UpdateMyPost/:id", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await post_service_1.default.UpdateMyPost(req.userId, req.params.id, req.body);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.delete("/DeleteMyPost/:PostId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await post_service_1.default.DeletePost(req.userId, req.params.id);
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
