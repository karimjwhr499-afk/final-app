
import { Lottie } from "lottie-react";
import mainloading from "../../assets/LottiFiles/loading.json"
import pageloading from "../../assets/LottiFiles/Loading animation blue.json"
import errorloading from "../../assets/LottiFiles/Error 404.json"

 
export default function LottieHandel({status}:{ status : "main" | "page" | "error" }) {
  return (
   <div className="flex justify-center items-center w-125 mx-auto">
     <Lottie 
     src={ status == "main" ? mainloading : status == "page" ? pageloading : status == "error" ? errorloading : "" }  
    autoplay loop />
    </div>
  )
}
