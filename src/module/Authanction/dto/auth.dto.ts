import z from 'zod'
import { SignUpScema } from '../Authanction.validation'
export interface loginDTO{
   name:string,
   age:number,
   email:string,
   password:string 
}
export type signupDTO= z.infer<typeof SignUpScema.body>


