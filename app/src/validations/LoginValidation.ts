import {z} from "zod"

export const loginSchema = z.object({
    email : z.string().min(1 , {message : "email is requied"}).email({message:"email is unvalid"}) , 
    password : z.string().min(1 , {message: "password is required"})
    .min(6 , {message: "password must be big than 6"}) , 
})

export type loginValidate = z.infer<typeof loginSchema>