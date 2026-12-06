import { Pagination } from "@mui/material";
import type { TproductData } from "../../zustand/products";
import CardProduct from "./CardProduct";
import useProducts from "../../zustand/products";
import SkeltonProducts from "../../skeltons/SkeltonProduct";
import { useState } from "react";

type Tproducts = {
  productsData: TproductData[];
  isPendding: boolean;
  page?: number;
  pages?: number ;
  limit?: number;
};

export default function Products({
  isPendding,
  productsData,
  page,
  pages ,
  limit,
}: Tproducts) {
  const handelChangePage = useProducts((s) => s.handelChangePage);

  const handelChangeLimit = useProducts((s) => s.handelChangeLimit);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("a-b");

  const FilterProducts = productsData.filter((product) =>
    product.title
      .toLocaleLowerCase()
      .includes(search.toLocaleLowerCase().trim()),
  );

  const SortProducts = FilterProducts.sort((a, b) => {
    if (sort === "a-b") {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });

  return (
    <div>
      <div className="flex gap-2 items-center">
        <label htmlFor="search"> search here </label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          id="search"
          className=" border border-gray-400 rounded-xl p-1 ps-3"
          placeholder="search"
        />
      </div>
      <div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="a-b">price( low - high)</option>
          <option value="b-a"> price ( high - low ) </option>
        </select>
      </div>
      <div>
        <select
          value={limit}
          onChange={(e: any) => handelChangeLimit(e.target.value)}
        >
          <option value={8}>8</option>
          <option value={12}>12</option>
          <option value={18}>18</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-10 gap-8 ">
        {isPendding ? (
          <SkeltonProducts />
        ) : (
          SortProducts.map((el) => <CardProduct key={el.id} {...el} />)
        )}
      </div>
      <div className="flex items-center justify-center mt-10">
        { pages > 1 && (
          <Pagination
            onChange={(_, val) => handelChangePage(val)}
            count={pages}
            color="primary"
          />
        )}
      </div>
    </div>
  );
}
