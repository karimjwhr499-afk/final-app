import React from 'react'
import { FaSpinner } from "react-icons/fa";

export default function Spinner() {
  return (
     <div className="flex items-center justify-center gap-3">
        <FaSpinner className='animate-spin'/>
        Loading...
     </div>
  )
}
