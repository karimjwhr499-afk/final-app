import AuthBtn from "./AuthBtn";
import Input from "./Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "../../zustand/auth";
import { useState } from "react";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { loginSchema, type loginValidate } from "../../validations/LoginValidation";
export default function SignInForm() {
  const [error, setError] = useState<string>(" ");
  const navigate  = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
  } = useForm<loginValidate>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const handelLogin = useAuth((s) => s.handelLogin);
  const isPendingLogin = useAuth((s) => s.isPendingLogin);

  const FormHandeler: SubmitHandler<loginValidate> = async (data) => {
    const response = await handelLogin(data);

    if (!response.success) {
      const err = response.mesaage as string;
      setError(err === "Invalid login credentials" ? "something wrong email or password" : err);
    } else {
      setError(" ");
      toast("Success Login", {
        position: "top-left",
        type : "success" , 
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition : Bounce  , 
      });

      navigate("/")
    }
  };

  return (
    <form
      onSubmit={handleSubmit(FormHandeler)}
      className="w-full p-5 md:w-200 xl:w-250 mx-auto flex flex-col gap-10  border-2 rounded-xl mt-10  bg-gray-300"
    >
      <p className="text-xl font-semibold text-blue-600 underline">
        Welcome Back : Login Now
      </p>
      <div className="flex flex-col px-8 gap-8">
      
        <div className="flex gap-5  ">
          <Input
            helper={errors.password?.message}
            error={errors.password ? true : false}
            register={register}
            type="password"
            name="password"
            label="Password"
          />
          <Input
            helper={errors.email?.message}
            error={errors.email ? true : false}
            register={register}
            type="email"
            name="email"
            label="Email"
          />
        </div>

     
    
        {error && (
          <div className="text-xl font-bold text-red-600 text-center">
            {error}
          </div>
        )}
        <AuthBtn isDirty={isDirty} isValid={isValid} isPending={isPendingLogin}>
          <div>Submit</div>
        </AuthBtn>
      </div>
    </form>
  );
}
