import Skeleton from '@mui/material/Skeleton';

export default function SkeltonProducts() {
    const array = Array(8).fill(0)
  return (

    
   
            array.map((_ , index)=>(
    
                <div key={index} className='flex flex-col  justify-center gap-4 w-max shadow-xl  p-5 px-8 rounded-2xl border-2 border-gray-400'>
                    <div >
                  <Skeleton variant="rectangular" width={250} height={250} />
    
                    </div>
                  
                  <Skeleton variant="text" width={100} height={30} />
                  <div className='flex gap-1'>
                  <Skeleton variant="rectangular" width={80} height={25} />
                  <Skeleton variant="rectangular" width={80} height={25} />
                  </div>
                  <div className='flex items-center justify-between'>
                  <Skeleton variant="circular" width={35} height={35} />
                  <Skeleton variant="circular" width={35} height={35} />
    
                  </div>
    
                </div>
    
            ))

   

        
    
  );
}