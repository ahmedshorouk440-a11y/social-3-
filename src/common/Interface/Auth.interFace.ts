export type Role = "admin" | "user"
export interface IAuth{
    FullName:string,
    email:string,
    password:string,
    isVerfied?:boolean,
    phone?:string,
    age?:number,
     deletedAt?:Date | null

     role?: Role,
     bio?: string,
      image?:string | undefined ,
      provider?:string,
       confirmEmail?:Date,
       isPrivate?: boolean;
      
}