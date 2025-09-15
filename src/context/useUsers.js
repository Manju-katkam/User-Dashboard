import { useContext } from "react";
import { UserContext } from "./UserContext";

export const useUsers = () => {
  return useContext(UserContext);
};
