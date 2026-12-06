import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  FormHelperText,
} from "@mui/material";

export default function Gender({register ,error , helper } : {register : any , error ?: boolean  , helper ?: string }) {
  return (
    <FormControl 
    error = {error}
    >
      <FormLabel id={"gender"}>Gender</FormLabel>
      <FormHelperText>{helper}</FormHelperText>
      <RadioGroup aria-labelledby={"gender"} name="gender">
        <FormControlLabel {...register("gender")} value="female" control={<Radio />} label="Female"  />
        <FormControlLabel {...register("gender")} value="male" control={<Radio />} label="Male" />
      </RadioGroup>
    </FormControl>
  );
}
