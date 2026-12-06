import type { ReactNode } from "react";
import Spinner from "../Re-UsableCom/Spinner";

type Tauthbtn = {
  children: ReactNode;
  isDirty : boolean ;
  isValid : boolean ;
  isPending : boolean ; 
};

export default function AuthBtn({ children , isDirty , isValid , isPending  } : Tauthbtn) {
  return (
  
    <button
      disabled={ !isDirty || !isValid || isPending }
      className="disabled:opacity-80 disabled:cursor-not-allowed hover:not-disabled:bg-cyan-600 bg-gray-600 duration-300  text-center cursor-pointer  border-2 text-white border-gray-700 rounded-lg py-3 text-xl font-bold flex justify-center items-center gap-3"
    >

      { isPending ? <Spinner/> : children}
      
    </button>

    
  );
}
