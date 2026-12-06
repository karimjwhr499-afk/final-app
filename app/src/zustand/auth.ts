import { create } from "zustand";
import type { registerValidate } from "../validations/RegisterValidation";
import { supabase } from "../supabase";
import type { loginValidate } from "../validations/LoginValidation";
import { toast } from "react-toastify";

export type TuserData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  created_at: string;
};

type Tresponse = {
  success: boolean;
  mesaage?: string;
};

type TauthSlice = {
  currentUser: null | TuserData;
  isPendingUser: boolean;
  getUserData: (id: string) => Promise<Tresponse>;
  handelRegister: (data: registerValidate) => Promise<Tresponse>;
  handelLogin: (data: loginValidate) => Promise<Tresponse>;
  isPending: boolean;
  isPendingLogin: boolean;
  isPendingLogout: boolean;
  restoreUserData: () => Promise<void>;
  logout: () => Promise<void>;
};

const useAuth = create<TauthSlice>((set, get) => ({
  isPendingUser: true,
  currentUser: null,
  isPending: false,
  isPendingLogout: false,
  handelRegister: async (data) => {
    set({ isPending: true });

    try {
      const { email, password, firstName, lastName, phone, gender } = data;

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      console.log(authData, authError);

      if (authError) {
        set({ isPending: false });
        return { success: false, mesaage: authError.message };
      }

      const user_id = authData.user?.id;

      const { data: tableData, error: tableError } = await supabase
        .from("users")
        .insert({
          id: user_id,
          name: firstName + " " + lastName,
          email,
          phone,
          gender,
        });

      if (tableError) {
        set({ isPending: false });
        return { success: false, mesaage: tableError.message };
      }

      return { success: true, mesaage: "success insert" };
    } catch (error) {
      const err = error as Error;
      set({ isPending: false });
      console.log(err.message);
      return { success: false, mesaage: err.message };
    } finally {
      set({ isPending: false });
    }
  },
  isPendingLogin: false,
  handelLogin: async (data) => {
    set({ isPendingLogin: true });
    try {
      const { email, password } = data;
      const { getUserData } = get();
      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({ email, password });

      if (loginError) {
        set({ isPendingLogin: false });
        return { success: false, mesaage: loginError.message };
      }

      // user is sign-in
      const user_id = loginData.user.id;
      const res = await getUserData(user_id);

      if (!res.success) {
        set({ isPendingLogin: false });
        return { success: false, mesaage: res.mesaage };
      }

      set({ isPendingLogin: false });

      return { success: true };
    } catch (error) {
      const err = error as Error;
      return { success: false, mesaage: err.message };
    } finally {
      set({ isPendingLogin: false });
    }
  },

  getUserData: async (id) => {
    const { data, error } = await supabase.from("users").select().eq("id", id);
    if (error) {
      set({ isPendingUser: false });
      return { success: false, mesaage: error.message };
    }

    set({ isPendingUser: false, currentUser: data[0] ?? null });

    return { success: true };
  },

  restoreUserData: async () => {
    const { getUserData } = get();

    try {
      const { data, error } = await supabase.auth.getSession();
      if (error || !data.session) {
        set({ isPendingUser: false });
        return;
      }

      const id = data.session.user.id;
      getUserData(id);
    } catch (error) {
      const err = error as Error;
      toast.error(err.message);
    }
  },

  logout: async () => {
    set({ isPendingLogout: true });
    const { error } = await supabase.auth.signOut();
    set({ isPendingLogout: false });
    if (error) {
      return;
    }
    set({ currentUser: null, isPendingLogout: false });
  },
}));

export default useAuth;
