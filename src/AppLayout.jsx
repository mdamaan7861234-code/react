import { Outlet } from "react-router-dom";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Header from "./components/Header";
import UserContext from "./utils/UserContext";
import { useState, useEffect } from "react";
import HotelListContext from "./Utils/HotelListContext";

 
const AppLayout = ()=>{
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();

const [allItems, setAllItems] = useState(null);
const [hotelList, setHotelList] = useState(null);

useEffect(()=> {
  const randomTrue = Math.random() < 0.3;
   if(!randomTrue){
    setUsername("guest");
    setEmail("guestEmail.com");
    return
   }

   const loggedInUser = {
    email: "mdamaan7861234@gmail.com",
    name: "Amaan"
   };

   setUsername(loggedInUser.name);
   setEmail(loggedInUser.email);
}, []);




  return (
    <div>
      <UserContext.Provider value={{ name: username, email: email }}>
        <HotelListContext.Provider value={{hotelList, setHotelList, allItems ,setAllItems}}>
          <Header />
          <Outlet />
          <Footer />
        </HotelListContext.Provider>
      </UserContext.Provider>
    </div>
  );
};

export default AppLayout;