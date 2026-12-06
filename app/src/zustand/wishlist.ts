import { create } from "zustand";
import axios from "axios";
import type { TproductData, Tresponse } from "./products";
import type { TuserData } from "./auth";
import useAuth from "./auth";
import { toast } from "react-toastify";

type Twishlist = {
  productsWishlist: TproductData[];
  ispending: boolean;
  likeOrdislike: (product: TproductData) => Promise<Tresponse>;
  fetchProductsWishlist: () => Promise<void>;
  _currentUser: () => null | TuserData;
  clearWishlist : () => void ;
};

const endpoint = "http://localhost:5000/wishlist";
const useWishlist = create<Twishlist>((set, get) => ({
  productsWishlist: [],
  ispending: false,
  _currentUser: () => {
    const user = useAuth.getState().currentUser;
    return user;
  },

  likeOrdislike: async (product) => {
      const { _currentUser , productsWishlist } = get();
      const user = _currentUser();
    if (!user) {
      return { success: false, message: "no user login" };
    }
    try {
      // get
      const isExsisted = await axios.get(
        `${endpoint}?user_id=${user.id}&&product_id=${product.id}`,
      );

      if (!isExsisted.data.length) {
        //post
        await axios.post(`${endpoint}`, {
          user_id: user.id,
          product_id: product.id,
          payload: product,
        });
        set({productsWishlist : [...productsWishlist , product] })
        return { success: true, message: "Success Add" };
      } else {
        // delete
        const wishlist_id = isExsisted.data[0].id;
        await axios.delete(`${endpoint}/${wishlist_id}`);
        set({ productsWishlist : productsWishlist.filter(el => el.id !== product.id ) })
        return { success: true, message: "Success Delete" };
      }
    } catch (error) {
      const err = error as Error;
      return { success: false, message: err.message };
    }
  },

  fetchProductsWishlist: async () => {
    const { _currentUser } = get();
    const user = _currentUser();
    if (!user) {
      return;
    }

    set({ ispending: true });
    try {
        await new Promise((res)=>setTimeout(res  , 1000))
      const { data } = await axios.get(`${endpoint}?user_id=${user.id}`);

      const payload = data.map((el : any) => el.payload);
        console.log(payload);
        
      set({ productsWishlist : payload });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message);
    } finally {
      set({ ispending: false });
    }
  },

  clearWishlist : ()=> set({productsWishlist : []})
}));

export default useWishlist;
