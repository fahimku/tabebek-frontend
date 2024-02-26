import { useContext } from "react";
import { AuthContext } from "src/context/JWTContext";
// import AuthContext from "../context/AuthProvider";

const useAuth = () => {
  return useContext(AuthContext);
};

export default useAuth;
