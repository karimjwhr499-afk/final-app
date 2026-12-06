import {z} from "zod"

export const registerSchema = z.object({
    firstName : z.string().min(1 , {message : "Enter Your Name"}),
    lastName : z.string().min(1 , {message : "Enter Your Name"}),
    phone : z.string().min(1).regex(/^01[0-25][0-9]{8}$/gm , {message : "phone is unvalid"}) , 
    email : z.string().min(1 , {message : "email is requied"}).email({message:"email is unvalid"}) , 
    password : z.string().min(1 , {message: "password is required"})
    .regex(/[A-Z]{1}/ , {message:"password req 1 big character"})
    .regex(/[a-z]{1}/ , {message:"password req 1 small character"})
    .regex(/[0-9]{3}/ ,{message:"password req 3 number"})
    .regex(/[*&^%$#@!/|?]/ ,{message:"password req "})
    .min(6 , {message: "password must be big than 6"}) , 
    confirm : z.string().min(1 , {message: "password confirm is required"}) ,
    gender : z.enum(["male" , "female"] , {message : 'gender must be male or female '})
}).refine((same)=> same.password == same.confirm , {message : 'password is not matching' , path :["confirm"]})

export type registerValidate = z.infer<typeof registerSchema>