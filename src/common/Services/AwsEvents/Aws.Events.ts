
import {EventEmitter} from 'node:events'

import { DataBaseRepositry } from '../../Repositry/dataBaseRepositry'
import { AuthModel } from '../../../model'
import { IAuth } from '../../Interface'
import { s3Service } from '../cloud.service'




export const AwsEvent = new EventEmitter()

const authRepoSitry = new DataBaseRepositry<IAuth>(AuthModel)
AwsEvent.on('uploadProfileImage' , async({userId , file})=>{
    try{
 const key = await s3Service.uploadAssets({file})
 await authRepoSitry.updateById({
    id: userId,
    update:{image:key}
 })
    }catch(error){
        console.log('Failed to upload profile image:', error)

    }
})