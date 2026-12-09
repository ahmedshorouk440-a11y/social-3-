
import express from "express"
import ApiRouter from './module/index'
import { handlerError } from "./middleware/GlobalError"
import { SuccessResponce } from "./common/Responce/Responce"
import cors from 'cors'
import {rateLimit} from 'express-rate-limit'
import { env } from "./common/Config/configService"
import { DataBaseConnection } from "./common/DataBase/Connection"
import { redisServices } from "./common/Services/Redis.service"
import type{Request, Response} from 'express'
import { s3Service } from "./common/Services/cloud.service"
import {promisify} from 'util'
import {pipeline} from "stream"
import { BadRequestExcption } from "./common/Excption/Excption"

const S3GetFile = promisify(pipeline)
const app = express()
const Limit =rateLimit({
    windowMs:10*60*1000,
    limit:200,
    message:"Too Many Request"

})
DataBaseConnection()
redisServices.connect()

app.use(express.json())
app.use(cors({ origin: "http://localhost:5173"}))  
app.use(ApiRouter)
app.get("/get", async (req, res, next) => {
    try {
      
        SuccessResponce({res , message:"Server is Running" , data:"test"})
    } catch (err) {
        next(err);
    }
});

app.get("/uploads/*path", async(req:Request, res:Response)=>{
    try{

    
let {path} =req.params as {path:string[]}
console.log(path)

let key = path.join('/')
console.log(key);
let {Body , ContentType} = await s3Service.getAsset({Key:key})
   S3GetFile(Body as NodeJS.ReadableStream , res )
  res.setHeader("Content-Type" , ContentType || "application/octet-stream")
  res.set("Cross-Origin-Resource-Policy" , "cross-origin")
   return res
    }catch(error){
     throw new BadRequestExcption("S3 Error Image")
    }
})
app.use(handlerError)







app.listen(env.port , ()=>{
  console.log(`server is running on port ${env.port}`)
})