import { useContext } from "react";
import { StoreContextValue } from "./storeContextValue";

export const useStore = () => {
  const context = useContext(StoreContextValue);
  if (!context) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return context;
};