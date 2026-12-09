"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AwsEvent = void 0;
const node_events_1 = require("node:events");
const dataBaseRepositry_1 = require("../../Repositry/dataBaseRepositry");
const model_1 = require("../../../model");
const cloud_service_1 = require("../cloud.service");
exports.AwsEvent = new node_events_1.EventEmitter();
const authRepoSitry = new dataBaseRepositry_1.DataBaseRepositry(model_1.AuthModel);
exports.AwsEvent.on('uploadProfileImage', async ({ userId, file }) => {
    try {
        const key = await cloud_service_1.s3Service.uploadAssets({ file });
        await authRepoSitry.updateById({
            id: userId,
            update: { image: key }
        });
    }
    catch (error) {
        console.log('Failed to upload profile image:', error);
    }
});
