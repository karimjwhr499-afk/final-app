import { create } from "zustand";
import type { TuserData } from "./auth";
import type { TproductData, Tresponse } from "./products";
import useAuth from "./auth";
import { toast } from "react-toastify";
import axios from "axios";

type TcartData = {
  CartData: TproductData[];
  ispending: boolean;
  AddToCart: (product: TproductData) => Promise<Tresponse>;
  _currentUser: () => null | TuserData;
  fetchProduct: () => Promise<void>;
};
var cart_id = " ";
const endpoint = "http://localhost:5000/cart";
const useCart = create<TcartData>((set, get) => ({
  CartData: [],
  ispending: false,
  _currentUser: () => {
    const user = useAuth.getState().currentUser;
    if (user) {
      return user;
    }
  },

  AddToCart: async (product) => {
    const { _currentUser , CartData } = get();

    const user = _currentUser();
    if (!user) {
      return { success: false, message: "no auth" };
    }

    try {
      const isExseted = await axios.get(
        `${endpoint}?user_id=${user.id}&&product_id=${product.id}`,
      );

      if (!isExseted.data.length) {
        await axios.post(`${endpoint}`, {
          user_id: user.id,
          product_id: product.id,
          payload: product,
        });
        console.log("add");
        set({CartData : [ ...CartData , product ]})
        return { success: true, message: "Success Add" };
      } else {
        const cart_id = isExseted.data[0].id 
        await axios.delete(`${endpoint}/${cart_id}`)
        
        set({CartData : CartData.filter(el => el.id != product.id ) })
        return { success: true, message: "Product is deleted" };
      }
    } catch (error) {
      const err = error as Error;
      return { success: false, message: err.message };
    }
  },

  fetchProduct: async () => {
    const { _currentUser } = get();
    const user = _currentUser();
    if (!user) {
      return;
    }
    set({ ispending: true });
    try {
      const { data } = await axios.get(`${endpoint}?user_id=${user.id}`);
      const payload = data.map((el: any) => el.payload);

      set({ CartData: payload });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message);
    } finally {
      set({ ispending: false });
    }
  },
}));

export default useCart;
