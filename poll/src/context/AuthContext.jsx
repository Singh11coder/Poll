import {createContext, useState} from "react";

export const MyStore = createContext();

export const MyStoreProvider = ({children}) => {
  
   const [registeredUser, setRegisteredUser] = useState(() => {
      return JSON.parse(localStorage.getItem("users")) || [];
   });

   const [loggedInUser,setLoggedInUser] = useState(() => {
      return JSON.parse(localStorage.getItem("users")) || [];
   })
   
   return (
      <MyStore.Provider
        value={{
           registeredUser,
           setRegisteredUser,
           loggedInUser,
           setLoggedInUser
        }}
      >
        {children}
      </MyStore.Provider>
   )
}