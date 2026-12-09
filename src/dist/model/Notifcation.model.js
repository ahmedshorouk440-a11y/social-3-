"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotifactionModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Enum_1 = require("../common/Enums/Enum");
const NotifcationSchema = new mongoose_1.default.Schema({
    notifaction_id: {
        type: String,
        required: true,
        unique: true,
        default: () => new mongoose_1.default.Types.ObjectId().toString(),
    },
    recipient_id: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    sender_id: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: String,
        enum: Object.values(Enum_1.NotificationTypeEnum),
        required: true
    },
    target_id: {
        type: mongoose_1.default.Schema.ObjectId,
        required: true
    },
    is_read: {
        type: Boolean,
        default: false
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});
exports.NotifactionModel = mongoose_1.default.model("notifaction", NotifcationSchema);
