"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dataBaseRepositry_1 = require("../../common/Repositry/dataBaseRepositry");
const model_1 = require("../../model");
const Excption_1 = require("../../common/Excption/Excption");
const Enum_1 = require("../../common/Enums/Enum");
class NotificationService {
    NotifcationRepositry;
    constructor() {
        this.NotifcationRepositry = new dataBaseRepositry_1.DataBaseRepositry(model_1.NotifactionModel);
    }
    async CreateNotifcation(senderId, recipientId, type, targetId) {
        if (typeof recipientId !== "string" || !mongoose_1.default.isValidObjectId(recipientId)) {
            throw new Excption_1.BadRequestExcption("Invalid recipientId");
        }
        if (typeof targetId !== "string" || !mongoose_1.default.isValidObjectId(targetId)) {
            throw new Excption_1.BadRequestExcption("Invalid targetId");
        }
        if (typeof senderId !== "string" || !mongoose_1.default.isValidObjectId(senderId)) {
            throw new Excption_1.BadRequestExcption("Invalid senderId");
        }
        if (!Object.values(Enum_1.NotificationTypeEnum).includes(type)) {
            throw new Excption_1.BadRequestExcption("Invalid Notification Type");
        }
        if (senderId === recipientId)
            return null;
        return await this.NotifcationRepositry.create({
            sender_id: new mongoose_1.default.Types.ObjectId(senderId),
            recipient_id: new mongoose_1.default.Types.ObjectId(recipientId),
            type,
            target_id: new mongoose_1.default.Types.ObjectId(targetId)
        });
    }
    async GetMyNofication(userId) {
        if (typeof userId !== "string" || !mongoose_1.default.isValidObjectId(userId)) {
            throw new Excption_1.BadRequestExcption("Invalid recipientId");
        }
        const notification = await this.NotifcationRepositry.findAll({
            filter: { recipient_id: userId },
            select: null,
            populate: { path: 'sender_id', select: 'FullName profileImage' }
        });
        return { count: notification.length, notification };
    }
    async GetUnReadNotification(userId) {
        if (typeof userId !== "string" || !mongoose_1.default.isValidObjectId(userId)) {
            throw new Excption_1.BadRequestExcption("Invalid userId");
        }
        const unread = await this.NotifcationRepositry.findAll({
            filter: { recipient_id: userId, is_read: false },
            select: null
        });
        return { unreadCount: unread.length };
    }
    async MarkAsRead(userId, notificationId) {
        if (typeof notificationId !== "string" ||
            !mongoose_1.default.isValidObjectId(notificationId)) {
            throw new Excption_1.BadRequestExcption("Invalid notification id");
        }
        const notification = await this.NotifcationRepositry.findOne({
            filter: {
                _id: notificationId,
                recipient_id: userId
            }
        });
        if (!notification) {
            throw new Excption_1.NotFoundExcption("Notification not found");
        }
        const notifications = await this.NotifcationRepositry.updateOne({
            filter: {
                _id: notificationId,
                recipient_id: userId
            },
            update: {
                $set: {
                    is_read: true
                }
            }
        });
        return notifications;
    }
    async DeleteNotification(userId, notificationId) {
        if (typeof notificationId !== "string" || !mongoose_1.default.isValidObjectId(notificationId)) {
            throw new Excption_1.BadRequestExcption("Invalid notificationId");
        }
        const notification = await this.NotifcationRepositry.findOneAndDelete({
            filter: { _id: notificationId, recipient_id: userId }
        });
        if (!notification)
            throw new Excption_1.NotFoundExcption("Notification Not Found");
        return { message: "Notification deleted" };
    }
    async MakeAllNotificationRead(userId) {
        if (typeof userId !== "string" || !mongoose_1.default.isValidObjectId(userId)) {
            throw new Excption_1.BadRequestExcption("Invalid UserId");
        }
        const data = await this.NotifcationRepositry.updateMany({
            filter: { recipient_id: new mongoose_1.default.Types.ObjectId(userId), is_read: false },
            update: { is_read: true },
        });
        return { message: "All notifications marked as read" };
    }
}
exports.NotificationService = NotificationService;
exports.default = new NotificationService();
