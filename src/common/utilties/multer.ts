
import multer from "multer";
import { MulterEnum } from "../Enums/multer.Stroage";
import {tmpdir} from 'os'
export const upload = ({
  storageKey = MulterEnum.DiskStorage,
}: { storageKey?: MulterEnum } = {}) => {
  const storage =
    storageKey === MulterEnum.MemoryStroage
      ? multer.memoryStorage()
      : multer.diskStorage({
      destination:(req, file, cb)=>{
          cb(null , tmpdir())
      },
      filename:(req, file,cb)=>{
        let uniqueName = `${Date.now}-${file.originalname}`
        cb(null , uniqueName)
      }

 })   
 return multer({storage})


}