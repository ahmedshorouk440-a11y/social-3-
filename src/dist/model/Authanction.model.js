"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const Enum_1 = require("../common/Enums/Enum");
const AuthScema = new mongoose_1.default.Schema({
    FullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: function () {
            return this.provider === Enum_1.ProviderEnum.SYSTEM;
        },
    },
    provider: {
        type: String,
        enum: Object.values(Enum_1.ProviderEnum),
        default: Enum_1.ProviderEnum.SYSTEM,
    },
    phone: {
        type: String,
    },
    image: {
        type: String
    },
    isVerfied: {
        type: Boolean,
        default: false
    },
    age: {
        type: Number,
    },
    deletedAt: { type: Date, default: null },
    bio: { type: String, maxlength: 150 },
    isPrivate: { type: Boolean, default: false },
    role: { type: String,
        enum: ["admin", "user"],
        default: "user" },
}, { strictQuery: true, timestamps: true });
// AuthScema.pre('validate', function () {
//   if (this.provider === ProviderEnum.GOOGLE && this.password) {
//     throw new BadRequestExcption("Google account can not have a password");
//   }
// });
// AuthScema.pre(/^find|^update|^count/, function (this: Query<any, any>) {
//   if (this.getOptions().paranoid === false) return;
//   this.where({ deletedAt: null });
// });
exports.AuthModel = mongoose_1.default.model('user', AuthScema);
