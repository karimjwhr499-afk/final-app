import { useEffect } from "react";
import Heading from "../components/Re-UsableCom/Heading";
import Container from "../components/Re-UsableCom/Container";
import useWishlist from "../zustand/wishlist";
import useAuth from "../zustand/auth";
import Products from "../components/Re-UsableCom/Products";
import { Link } from "react-router-dom";

export default function WishList() {
  const productsWishlist = useWishlist((s) => s.productsWishlist);
  const ispending = useWishlist((s) => s.ispending);

  return (
    <Container>
      <Heading title="WishList" />
      {!ispending && !productsWishlist.length ? (
        <div className="flex items-center justify-center flex-col gap-4">
          <div className="text-2xl font-bold text-center mt-16">
            {" "}
            Your WishList Is Empty{" "}
          </div>
          <Link
            to={"/shop"}
            className="text-lg font-black p-3 text-white rounded-2xl bg-blue-500"
          >
            {" "}
            Go To Shopping{" "}
          </Link>
        </div>
      ) : (
        <Products productsData={productsWishlist} isPendding={ispending} />
      )}
    </Container>
  );
}
