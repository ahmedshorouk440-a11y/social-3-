
import mongoose  , { Query }  from "mongoose";
import { IAuth } from "../common/Interface/Auth.interFace";
import { ProviderEnum } from "../common/Enums/Enum";
import { BadRequestExcption } from "../common/Excption/Excption";
import { hash } from "../common/Hash/Hash";



const AuthScema = new mongoose.Schema<IAuth>({
    FullName:{
    type:String,
     required:true

    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password: {
        type: String,
        required: function (this: IAuth) {
            return this.provider === ProviderEnum.SYSTEM;
        },
    },

    
    provider: {
        type: String,
        enum: Object.values(ProviderEnum),
        default: ProviderEnum.SYSTEM,
    },
     phone:{
        type:String,
     
    },
     image:{
      type:String
    },
    isVerfied:{
   type:Boolean,
    default:false
    },
    age:{
        type:Number,
     },
     deletedAt: { type: Date, default: null }
     ,
     bio: { type: String, maxlength: 150 },
     isPrivate: { type: Boolean, default: false },
     
    role: { type: String,
     enum: ["admin", "user"],
      default: "user" },
      
},{strictQuery: true , timestamps:true} 

)





// AuthScema.pre('validate', function () {
//   if (this.provider === ProviderEnum.GOOGLE && this.password) {
//     throw new BadRequestExcption("Google account can not have a password");
//   }
// });




// AuthScema.pre(/^find|^update|^count/, function (this: Query<any, any>) {
//   if (this.getOptions().paranoid === false) return;
//   this.where({ deletedAt: null });
// });


export const AuthModel = mongoose.model<IAuth>('user' , AuthScema)