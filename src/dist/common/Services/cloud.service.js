"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3Service = exports.S3Services = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const configService_1 = require("../Config/configService");
const multer_Stroage_1 = require("../Enums/multer.Stroage");
const fs_1 = require("fs");
const lib_storage_1 = require("@aws-sdk/lib-storage");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
class S3Services {
    client;
    constructor() {
        this.client = new client_s3_1.S3Client({
            region: configService_1.env.REGION,
            credentials: {
                accessKeyId: configService_1.env.S3_ACCESS_KEY,
                secretAccessKey: configService_1.env.S3_Secrit_Key
            }
        });
    }
    async uploadAssets({ storageKey = multer_Stroage_1.MulterEnum.MemoryStroage, Bucket = configService_1.env.S3_BUCKETNAME, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, ContentType }) {
        const key = `socialMedia-${file.originalname}`;
        const commend = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body: storageKey == multer_Stroage_1.MulterEnum.MemoryStroage ? file.buffer : (0, fs_1.createReadStream)(file.path)
        });
        await this.client.send(commend);
        return key;
    }
    async uploadBigAssets({ storageKey = multer_Stroage_1.MulterEnum.DiskStorage, Bucket = configService_1.env.S3_BUCKETNAME, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, ContentType, partSize = 5 }) {
        const key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}/${file.originalname}`;
        const uploadFile = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket,
                Key: key,
                ACL,
                Body: storageKey == multer_Stroage_1.MulterEnum.MemoryStroage ? file.buffer : (0, fs_1.createReadStream)(file.path),
                ContentType,
            }, partSize: partSize * 1024 * 1024
        });
        uploadFile.on("httpUploadProgress", (progress) => {
            if (progress.loaded && progress.total) {
                const percent = Math.round((progress.loaded / progress.total) * 100);
                console.log(`Upload progress: ${percent}%`);
            }
        });
        await uploadFile.done;
    }
    async getAsset({ Bucket = configService_1.env.S3_BUCKETNAME, Key }) {
        let image = new client_s3_1.GetObjectCommand({
            Bucket,
            Key
        });
        return await this.client.send(image);
    }
    async DeleteAsset({ Bucket = configService_1.env.S3_BUCKETNAME, Key }) {
        let image = new client_s3_1.DeleteObjectCommand({
            Bucket,
            Key
        });
        return await this.client.send(image);
    }
    async createPresignUrl({ Bucket = configService_1.env.S3_BUCKETNAME, path = "general", ContentType, Expires = 5, originalName }) {
        let key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}/${originalName}`;
        const commend = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: key,
            ContentType
        });
        const url = (0, s3_request_presigner_1.getSignedUrl)(this.client, commend, {
            expiresIn: Expires * 60
        });
        return url;
    }
}
exports.S3Services = S3Services;
exports.s3Service = new S3Services();
