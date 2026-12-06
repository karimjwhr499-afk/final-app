import banner1 from "../assets/image-18.jpg";
import banner2 from "../assets/image-19.jpg";
import banner3 from "../assets/image-17.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay , Navigation , Pagination  } from "swiper/modules";
import { motion } from "framer-motion"
import "swiper/css";
import "swiper/swiper-bundle.css";


const banners = [
  { img: banner1, title: "Men Fashon" },
  { img: banner2, title: "Women Fashon" },
  { img: banner3, title: "Kids Fashon" },
];

export default function Slider() {
  return (
    <div className="size-full">
      <Swiper
       className="size-full rounded-2xl"
       
        modules={[Autoplay ,  Navigation , Pagination ]}
        navigation = {true}
        pagination = {{
          clickable : true
        }}
        autoplay={{
         delay : 2500 , 
         pauseOnMouseEnter : true 
        }}
        loop = {true}
        speed={1000}
         >
        {banners.map((el) => (
          <SwiperSlide>
            <div className="size-full relative">
              <img className="object-cover size-full" src={el.img} alt="" />
              <div className=" text-center absolute flex items-center bg-black/50 justify-center size-full  inset-0 ">
              <motion.div
              initial = {{ y : 200 , opacity : 0.5 }}
              whileInView = {{ y : 0 , opacity : 1 }}
               transition = {{duration : 0.5 }}
            
               className=" text-white flex gap-4 items-center justify-center flex-col px-20  size-full">
                <p className=" text-lg md:text-xl lg:text-3xl font-black">
                  {el.title}
                </p>
                <p className="text-sm lg:text-lg font-sans">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic,
                  cum. Nemo maxime minima cupiditate est, in quasi voluptas
                  dolores, a eveniet officiis fuga, exercitationem incidunt
                  quidem ullam rerum animi. Nam.
                </p>
                <motion.div
                
                whileHover={{scale : 1.1}}
                whileTap={{scale : 0.95 }}

                className="px-5 py-2 rounded-lg border hover:bg-black text-lg font-bold duration-300 cursor-pointer">Shop Now</motion.div>

              </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
