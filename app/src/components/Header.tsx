import Slider from "./Slider";
import offer1 from "../assets/image-20.jpg"
import offer2 from "../assets/image-21.jpg"

const offers = [
  {img : offer1} , 
  {img : offer2} , 
]

export default function Header() {
 

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="h-[53vh] lg:col-span-8 ">
        <Slider />
      </div>
      <div className="h-[53vh] lg:col-span-4  flex flex-col gap-4">
        {
          offers.map(el => (
            <div key={el.img} className="relative size-full">
              <img className="object-cover rounded-2xl size-full" src={el.img} alt="" />
              <div className="absolute inset-0 size-full flex flex-col justify-center items-center gap-2 text-white">
                <p className="text-lg">Save 20%</p>
                <p className="text-lg font-bold">Special Offer</p>
                <div className="px-5 py-1 rounded-lg border hover:bg-black text-lg font-bold duration-300 cursor-pointer">Shop Now</div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
