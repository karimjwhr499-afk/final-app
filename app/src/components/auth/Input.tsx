import { IconButton, InputAdornment } from "@mui/material";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { LuEyeClosed } from "react-icons/lu";
import { MdRemoveRedEye } from "react-icons/md";

type TinputData = {
  type: string;
  name: string;
  label: string;
  error?: boolean;
  helper?: string;
  register: any;
};

export default function Input({ type, name, label, register , error , helper }: TinputData) {
  const [isVisible, setisVisible] = useState(false);

  return (
    <TextField
    error = {error}
    helperText = {helper}
      {...register(name)}
      type={type == "password" ? (!isVisible ? "password" : "text") : "text"}
      name={name}
      label={label}
      id="outlined-basic"
      variant="outlined"
      className="w-full"
      slotProps={
        type == "password"
          ? {
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setisVisible((prev) => !prev)}>
                      {isVisible ? <LuEyeClosed /> : <MdRemoveRedEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }
          : undefined
      }
    />
  );
}
