import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    teamSize: "",
    plan: "",
    workspace: "",
    timezone: "",
  });

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
