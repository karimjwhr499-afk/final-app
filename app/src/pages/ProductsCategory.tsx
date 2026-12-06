import Container from "../components/Re-UsableCom/Container";
import Heading from "../components/Re-UsableCom/Heading";
import { useParams } from "react-router-dom";
import useProducts from "../zustand/products";
import { useEffect, useState } from "react";
import Products from "../components/Re-UsableCom/Products";

export default function ProductsCategory() {
  const param = useParams();
  const category = param.category as string;

  const fetchProducts = useProducts((state) => state.fetchProducts);
  const productsData = useProducts((state) => state.productsData);
  const isPendding = useProducts((state) => state.isPendding);
  const page = useProducts((state) => state.page);
  const pages = useProducts((state) => state.pages);
  const [error, seterror] = useState("");

  useEffect(() => {
    const handelFetch = async () => {
      const response = await fetchProducts(category);

      if (!response.success) {
        const errmsg = response.message as string;
        seterror(errmsg);
      } else {
        seterror("");
      }
    };
    handelFetch();
  }, [page , category]);

  return (
    <Container>
      <Heading title={category} category />
          {!error ? (
              <Products
                productsData={productsData}
                isPendding={isPendding}
                page={page}
                pages={pages}
              />
            ) : (
              <div className="py-3 bg-red-500 text-2xl text-center rounded-lg mt-20 text-white">
                {error}
              </div>
            )}
    </Container>
  );
}
