import AuthBtn from "./AuthBtn";
import Gender from "./Gender";
import Input from "./Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type registerValidate,
} from "../../validations/RegisterValidation";

import useAuth from "../../zustand/auth";
import { useState } from "react";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
export default function SignUpForm() {
  const [error, setError] = useState<string>(" ");
  const navigate  = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
  } = useForm<registerValidate>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const handelRegister = useAuth((s) => s.handelRegister);
  const isPending = useAuth((s) => s.isPending);

  const FormHandeler: SubmitHandler<registerValidate> = async (data) => {
    const response = await handelRegister(data);

    if (!response.success) {
      const err = response.mesaage as string;
      setError(err);
    } else {
      setError(" ");
      toast("Success signUp", {
        position: "top-right",
        type : "success" , 
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition : Bounce  , 
      });

      navigate("/sign-in")
    }
  };

  return (
    <form
      onSubmit={handleSubmit(FormHandeler)}
      className="w-full p-5 md:w-200 xl:w-250 mx-auto flex flex-col gap-10  border-2 rounded-xl mt-10  bg-gray-300"
    >
      <p className="text-xl font-semibold text-blue-600 underline">
        Welcome User : Enter Your Data
      </p>
      <div className="flex flex-col px-8 gap-8">
        <div className="flex gap-5 ">
          <Input
            helper={errors.firstName?.message}
            error={errors.firstName ? true : false}
            register={register}
            type="text"
            name="firstName"
            label="FirstName"
          />
          <Input
            helper={errors.lastName?.message}
            error={errors.lastName ? true : false}
            register={register}
            type="text"
            name="lastName"
            label="LastName"
          />
        </div>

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

        <div className="flex gap-5  ">
          <Input
            helper={errors.confirm?.message}
            error={errors.confirm ? true : false}
            register={register}
            type="password"
            name="confirm"
            label="Confirm"
          />
          <Input
            helper={errors.phone?.message}
            error={errors.phone ? true : false}
            register={register}
            type="number"
            name="phone"
            label="Phone"
          />
        </div>
        <Gender
          helper={errors.gender?.message}
          error={errors.gender ? true : false}
          register={register}
        />
        {error && (
          <div className="text-xl font-bold text-red-600 text-center">
            {error}
          </div>
        )}
        <AuthBtn isDirty={isDirty} isValid={isValid} isPending={isPending}>
          <div>Submit</div>
        </AuthBtn>
      </div>
    </form>
  );
}
