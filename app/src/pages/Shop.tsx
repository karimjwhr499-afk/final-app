import { useEffect, useState } from "react";
import Container from "../components/Re-UsableCom/Container";
import Heading from "../components/Re-UsableCom/Heading";
import Products from "../components/Re-UsableCom/Products";
import useProducts from "../zustand/products";
import useCart from "../zustand/cart";
import useAuth from "../zustand/auth";

export default function Shop() {
  const fetchProducts = useProducts((state) => state.fetchProducts);
  const productsData = useProducts((state) => state.productsData);
  const isPendding = useProducts((state) => state.isPendding);
  const page = useProducts((state) => state.page);
  const pages = useProducts((state) => state.pages);
  const [error, seterror] = useState("");
  const limit = useProducts((s) => s.limit);

  useEffect(() => {
    const handelFetch = async () => {
      const response = await fetchProducts();

      if (!response.success) {
        const errmsg = response.message as string;
        seterror(errmsg);
      } else {
        seterror("");
      }
    };
    handelFetch();
  }, [page , limit]);

  return (
    <Container ClassName="h-[500vh]">
      <Heading title="Shop" />
      {!error ? (
        <Products
          productsData={productsData}
          isPendding={isPendding}
          page={page}
          pages={pages}
          limit = {limit}
        />
      ) : (
        <div className="py-3 bg-red-500 text-2xl text-center rounded-lg mt-20 text-white">
          {error}
        </div>
      )}
    </Container>
  );
}
