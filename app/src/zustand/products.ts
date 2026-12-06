import { create } from "zustand";
import axios from "axios";

// 1- type of product( object )

export type TproductData = {
  id: number;
  image: string;
  category?: string;
  price: number;
  title: string;
  discount: number;
  stock: number;
  description?: string;
};

export  type Tresponse = {
  success: boolean;
  message?: string;
};

// 2-type of state and fun products slice
export type TproductSlice = {
  productsData: TproductData[];
  categories: string[];
  isPendding: boolean;
  page : number;
  pages : number;
  limit : number ; 
  fetchProducts: (category?: string) => Promise<Tresponse>;
  fetchCategories: () => void;
  handelChangePage: (page: number) => void;
  handelChangeLimit: (limit: number) => void;
};

const endPoint = "https://fakestoreapi.com/products";


const useProducts = create<TproductSlice>((set, get) => ({
  productsData: [],
  categories: [],
  isPendding: false,
  page: 1,
  pages: 1,
  limit : 8 , 
  fetchProducts: async (category) => {
    set({ isPendding: true });
    const { page , limit } = get();
    try {
      const url = category
        ? `${endPoint}?_limit=${limit}&_page=${page}&category=${category}`
        : `${endPoint}?_limit=${limit}&_page=${page}`;

      const respons = await axios.get(url);
      const productsLength = respons.headers["x-total-count"];

      set({
        productsData: respons.data,
        pages: Math.ceil(productsLength / limit),
      });

      return { success: true };
    } catch (error) {
      const Err = error as Error;
      return { success: false, message: Err.message };
    } finally {
      set({ isPendding: false });
    }
  },

  handelChangePage: (page) => set({ page }),

  handelChangeLimit : ( limit ) => set({limit}) , 

  fetchCategories: async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/productCategories`,
      );
      set({ categories: data });
    } catch (error) {
      const err = error as Error;
      console.log(err.message);
    }
  },
}));

export default useProducts;
