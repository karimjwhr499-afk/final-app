import type { ReactElement } from "react";
import { Link, NavLink } from "react-router-dom";

type Tnavlinks = {
    name : string , 
    path : string , 
    icon : ReactElement , 
}

export default function NavLinks( {name , path , icon} : Tnavlinks ) {
  return (
     <li className="font-bold text-lg hover:text-(--main-color) duration-300 p-2">
          <NavLink className="flex items-center gap-1" to={path}>{icon} {name}</NavLink>
    </li>
    
  )
}
