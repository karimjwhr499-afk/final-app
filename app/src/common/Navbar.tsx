import { IoMdArrowDropdown } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { MdShoppingCart } from "react-icons/md";
import { BsInfoLg } from "react-icons/bs";
import { FaHome } from "react-icons/fa";
import NavLinks from "../components/NavLinks";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import AuthProsses from "../components/auth/AuthProsses";
import useProducts from "../zustand/products";
import useAuth from "../zustand/auth";
import useWishlist from "../zustand/wishlist";
import useCart from "../zustand/cart";

const Links = [
  {
    name: "Home",
    path: "/",
    icon: <FaHome />,
  },
  {
    name: "About",
    path: "about",
    icon: <BsInfoLg />,
  },
  {
    name: "Shop",
    path: "shop",
    icon: <MdShoppingCart />,
  },
  {
    name: "Contact",
    path: "contact",
    icon: <IoMdContact />,
  },
];

export default function Navbar() {
  const DrobDown = useRef<HTMLDivElement>(null);
  const productsWishlist = useWishlist((s) => s.productsWishlist);

  const openDrobDown = () => {
    if (DrobDown.current) {
      DrobDown.current.classList.toggle("scale-y-0");
    }
  };

  const { pathname } = useLocation();

  console.log(pathname);

  const fetchCategories = useProducts((s) => s.fetchCategories);
  const categories = useProducts((s) => s.categories);

  const fetchProductsWishlist = useWishlist((s) => s.fetchProductsWishlist);
  const CartData = useCart((s) => s.CartData);

  const fetchProduct = useCart((s) => s.fetchProduct);
  const user = useAuth((s) => s.currentUser);

  useEffect(() => {
    fetchProduct();
    fetchCategories();
    fetchProductsWishlist();
  }, [user]);

  return (
    <nav className="bg-(--secondary-color) text-white flex items-center justify-between px-10 py-3 sticky top-0 z-20">
      <p className="text-2xl font-bold">
        Bravo <span className="text-(--main-color)">Shop</span>
      </p>

      <ul className="flex items-center gap-2">
        {Links.map((el) => (
          <NavLinks key={el.name} {...el} />
        ))}

        <li className="font-bold text-lg hover:text-(--main-color) duration-300 p-2">
          <div
            onClick={openDrobDown}
            className={`${pathname.startsWith("/products") ? "active" : ""} relative cursor-pointer`}
          >
            <p className="flex items-center ">
              Products <IoMdArrowDropdown />
            </p>
            <div
              ref={DrobDown}
              className="flex z-10 flex-col origin-top scale-y-0 duration-300  bg-(--main-color) p-2 rounded-md absolute top-full inset-s-0 w-max text-black font-light "
            >
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products/${category}`}
                  className="py-1 px-5 hover:bg-white duration-300"
                >
                  {category} products
                </Link>
              ))}
            </div>
          </div>
        </li>
      </ul>
      <div className="flex gap-5 items-center">
        <AuthProsses />
        <Link to={"wishlist"}>
          <FaHeart className="text-(--main-color) text-xl inline" />
          <sub>({productsWishlist.length})</sub>
        </Link>
        <Link to={"cart"}>
          <FaCartShopping className="text-(--main-color) text-xl inline" />
          <sub>({CartData.length})</sub>
        </Link>
      </div>
    </nav>
  );
}
