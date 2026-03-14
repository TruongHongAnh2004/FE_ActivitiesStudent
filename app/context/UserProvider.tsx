"use client"
import { PropsWithChildren, createContext, useContext, useState, useEffect } from "react";

interface IUserData {
    name: string
    role: string
}

interface IUserContext {
    userData: IUserData
}

const UserContext = createContext<IUserContext>({userData: {name: "", role: ""}});

export function UserProvider({ children }: PropsWithChildren) {
  const [userData, setUserData] = useState({ name: "", role: "" });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/users/information/?email=anguyenvangmail")
      .then((response) => response.json())
      .then((result) => {
        setUserData({ name: result.name, role: result.role });
      })
      .catch((error) => console.error(error));
  }, []);

  return <UserContext.Provider value={{userData}}>{children}</UserContext.Provider>;
}

export const useUser = () => useContext(UserContext)