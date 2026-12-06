import { memo } from "react";
import { MdShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import type { TproductData } from "../../zustand/products";
import useWishlist from "../../zustand/wishlist";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import useCart from "../../zustand/cart";
import { MdDelete } from "react-icons/md";
function CardProduct({
  id,
  title,
  image,
  price,
  discount,
  stock,
}: TproductData) {
  const totalPrice = price - (price * discount) / 100;
  const likeOrdislike = useWishlist((s) => s.likeOrdislike);
  const productsWishlist = useWishlist((s) => s.productsWishlist);
  const AddToCart = useCart((s) => s.AddToCart);
  const CartData = useCart((s) => s.CartData);

  const liked = productsWishlist.some((el) => el.id === id);
  const inCart = CartData.some((el) => el.id == id);
  const naviget = useNavigate();
  const handelWishlist = async (
    id: number,
    title: string,
    image: string,
    price: number,
    discount: number,
    stock: number,
  ) => {
    const product = { id, title, image, price, discount, stock };
    const res = await likeOrdislike(product);

    if (res.success) {
      Swal.fire({
        title: ` <span class= "${res.message == "Success Add" ? "text-green-400" : "text-red-500"}" >${res.message}</span> `,
        text: "You clicked the button!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      if (res.message == "no user login") {
        Swal.fire({
          title: ` <span>${res.message}</span> `,
          text: "You clicked the button!",
          icon: "warning",
          showCancelButton: true,
          showConfirmButton: true,
          confirmButtonText: "Login Now",
        }).then((result) => {
          if (result.isConfirmed) {
            naviget("/sign-in");
          }
        });
      } else {
        toast.error(res.message);
      }
    }
  };

  const handelCart = async (
    id: number,
    title: string,
    image: string,
    price: number,
    discount: number,
    stock: number,
  ) => {
    const product = { id, title, image, price, discount, stock };

    const res = await AddToCart(product);

    if (res.success) {
      Swal.fire({
        title: ` <span class= "${res.message == "Success Add" ? "text-green-400" : "text-red-500"}" >${res.message}</span> `,
        text: "You clicked the button!",
        icon: res.message == "Success Add" ? "success" : "info",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      if (res.message == "no user login") {
        Swal.fire({
          title: ` <span>${res.message}</span> `,
          text: "You clicked the button!",
          icon: "warning",
          showCancelButton: true,
          showConfirmButton: true,
          confirmButtonText: "Login Now",
        }).then((result) => {
          if (result.isConfirmed) {
            naviget("/sign-in");
          }
        });
      } else {
        toast.error(res.message);
      }
    }
  };

  return (
    <div className="card relative overflow-hidden bg-white shadow-xl rounded-2xl border-2 border-gray-400">
      <div className="absolute inset-0 top-3 -left-9 bg-blue-500 size-max p-1 text-white -rotate-50 w-30 text-center">
        {discount}%
      </div>
      <div className="p-5 flex items-center justify-center">
        <img className="rounded-2xl h-60 object-cover" src={image} alt="" />
      </div>
      <div className="body p-5 flex flex-col gap-2">
        <p className="text-2xl font-bold">{title.split(" ").slice(0 , 3 ).join()}</p>
        <p className="text-xl flex gap-3">
          {totalPrice.toFixed(2)}
          <del className="opacity-50">${price}</del>
        </p>

        <div className=" process flex items-center justify-between text-2xl">
          <button
            className={`cursor-pointer ${liked ? "text-red-600" : "text-black"}`}
          >
            <FaRegHeart
              onClick={() =>
                handelWishlist(id, title, image, price, discount, stock)
              }
            />
          </button>
          <button
            onClick={() => handelCart(id, title, image, price, discount, stock)}
            className="cursor-pointer flex items-center"
          >
            {inCart ? (
              <span className="text-[17px] text-red-500 font-bold">
                Delete from Cart
              </span>
            ) : (
              <span className="text-[17px] text-green-500 font-bold">
                Add To Cart
              </span>
            )}
            <MdShoppingCart className="text-md" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(CardProduct);
