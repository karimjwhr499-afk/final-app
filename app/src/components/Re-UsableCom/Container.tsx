import type { ReactNode } from "react";


export default function Container({children , ClassName} : { children : ReactNode , ClassName ?: string }) {
  return(
   <div className={`${ClassName} container mx-auto my-5 px-8 xl:px-20`}>
    {children}
  </div>
  )
}
