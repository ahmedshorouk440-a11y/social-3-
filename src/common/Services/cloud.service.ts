

import {DeleteObjectCommand, GetObjectCommand, ObjectCannedACL, PutObjectCommand, S3Client} from "@aws-sdk/client-s3"
import { env } from "../Config/configService"
import { MulterEnum } from "../Enums/multer.Stroage"
import {createReadStream} from "fs"
import { Upload } from "@aws-sdk/lib-storage"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
export class S3Services{
    private client :S3Client
   constructor(){
    this.client =new S3Client({
       region:env.REGION,
       credentials:{
        accessKeyId:env.S3_ACCESS_KEY,
        secretAccessKey:env.S3_Secrit_Key}})

   }
   async uploadAssets({
    storageKey = MulterEnum.MemoryStroage,
    Bucket = env.S3_BUCKETNAME,
    path="general",
    ACL= ObjectCannedACL.private,
    file,
    ContentType
   }:{
     storageKey?:MulterEnum
    Bucket?:string |undefined,
    path?:string,
    ACL?:ObjectCannedACL,
    file:Express.Multer.File,
    ContentType?:string

   }){
      const key = `socialMedia-${file.originalname}`
      const commend =new PutObjectCommand({
        Bucket,
        Key:key,
        ACL,
        Body:storageKey == MulterEnum.MemoryStroage? file.buffer : createReadStream(file.path) 

      })
      await this.client.send(commend)
      return key
   }
  async uploadBigAssets({
   storageKey = MulterEnum.DiskStorage,
     Bucket= env.S3_BUCKETNAME,
    path = "general",
    ACL=ObjectCannedACL.private,
    file,
    ContentType,
    partSize=5
  }:{storageKey?:MulterEnum,
  Bucket?:string,
   path?:string,
   ACL?:ObjectCannedACL,
   file:Express.Multer.File,
   ContentType?:string,
   partSize?:number
  }){
     const key = `socialMedia/${path}/${Math.round(Math.random()*100000)}/${file.originalname}`
     const uploadFile= new Upload({
      client:this.client,
      params:{
       Bucket,
         Key:key,
         ACL,
          Body:storageKey == MulterEnum.MemoryStroage? file.buffer : createReadStream(file.path) ,

         ContentType,
         
      }, partSize:partSize*1024 *1024
      

      
     
  })
  uploadFile.on("httpUploadProgress", (progress) => {
  if (progress.loaded && progress.total) {
    const percent = Math.round((progress.loaded / progress.total) * 100);
    console.log(`Upload progress: ${percent}%`);
  }
});
await uploadFile.done
  }

  async getAsset({
 Bucket=env.S3_BUCKETNAME,
Key
  }:{ Bucket?:string,
   Key:string
  }){
    let image = new GetObjectCommand({
      Bucket,
      Key
    })
   return await this.client.send(image)
  }

  async DeleteAsset({
 Bucket=env.S3_BUCKETNAME,
Key
  }:{ Bucket?:string,
   Key:string
  }){
    let image = new DeleteObjectCommand({
      Bucket,
      Key
    })
   return await this.client.send(image)
  }
  async createPresignUrl({
   
  
     Bucket= env.S3_BUCKETNAME,
    path = "general",
    ContentType,
    Expires=5,
    originalName
  }:{
  Bucket?:string,
   path?:string,
  Expires?:number
  
   ContentType?:string,
   originalName?:string
  }
  ){
   let key = `socialMedia/${path}/${Math.round(Math.random()*100000)}/${originalName}`
   const commend = new PutObjectCommand({
    Bucket,
    Key:key,
    ContentType
   })
   const url = getSignedUrl(this.client , commend , {
      expiresIn:Expires *60
   })
   return url
  }
}
export const s3Service = new S3Services()