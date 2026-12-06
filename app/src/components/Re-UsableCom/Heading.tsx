

type TheadingProps = {
title : string , 
category ?: boolean , 
user ?: boolean , 
}

export default function Heading( {title , category , user } : TheadingProps  ) {
  return (
    <p className="flex items-center gap-1 justify-center text-2xl font-black ">
      <span className="bg-(--secondary-color) py-2 px-4 rounded-xl  text-white">
        {title}
      </span>
      { category ? "Products" : !user ? "Now" : "" }
    </p>
  );
}
