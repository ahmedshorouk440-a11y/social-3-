"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Excption_1 = require("../../common/Excption/Excption");
const Notifaction_service_1 = __importDefault(require("./Notifaction.service"));
const Responce_1 = require("../../common/Responce/Responce");
const Auth_middle_1 = require("../../middleware/Auth.middle");
const router = (0, express_1.Router)();
router.post("/AddNotifcation", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        const { recipient_id, type, target_id } = req.body;
        const data = await Notifaction_service_1.default.CreateNotifcation(req.userId, recipient_id, type, target_id);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Notification created" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetMyNotifcation", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await Notifaction_service_1.default.GetMyNofication(req.userId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "My Notification" });
    }
    catch (error) {
        next(error);
    }
});
router.get("/GetUnReadNotification", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        const data = await Notifaction_service_1.default.GetUnReadNotification(req.userId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.patch("/MarkAsRead/:notificationId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        const data = await Notifaction_service_1.default.MarkAsRead(req.userId, req.params.notificationId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.delete("/DeleteNotification/:notificationId", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("UnAuthrized");
        let data = await Notifaction_service_1.default.DeleteNotification(req.userId, req.params.notificationId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
router.patch("/MakeAllNotificationRead", Auth_middle_1.auth, async (req, res, next) => {
    try {
        if (!req.userId)
            throw new Excption_1.NotFoundExcption("Unauthrized");
        const data = await Notifaction_service_1.default.MakeAllNotificationRead(req.userId);
        (0, Responce_1.SuccessResponce)({ res, data, message: "Done" });
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
