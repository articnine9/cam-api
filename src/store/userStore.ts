import { create } from "zustand";

interface User {
  name: string;
  phone: string;
  altr_phone?: string;
  email: string;
  address: string;
  pincode: string;
}

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
