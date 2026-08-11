import{ Link } from "react-router-dom";
import { useState, useContext } from "react";
import { logoURL } from "../utils/constants";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext"; 
import HotelListContext from "../utils/HotelListContext";
const Header = () => {
  const data = useContext(UserContext);

  const {hotelList, setHotelList, allItems} = useContext(HotelListContext);
  const [filterToggle, setFilterToggle] = useState(false);

  function setFilter(){
    console.log("Button clicked and setFilter function called");

    if(!filterToggle){
      const filterArray = hotelList.filter((restaurant)=>{
        if(restaurant.info.avgRating > 4.3){
          return true;
        }else{
          return false;
        }
      });

      setHotelList(filterArray);
      setFilterToggle(!filterToggle);
    }else{
      setHotelList(allItems);
      setFilterToggle(!filterToggle);
    }
  }
const isOnline = useOnlineStatus();
return(
  <div className="header">
    <Link to={"/"}>
  <div className="logo-container">
    <img className="header-logo" src={logoURL}/>
    <span className="site-name">Fresh Bite</span>
  </div>
  </Link>
  <div className="search-bar">
    <input placeholder="Search for restaurant and food" onChange={(e) =>{
      const query = e.target.value.toLowerCase();
      const filteredList = (allItems || []).filter((restaurant) =>
        restaurant.info.name.toLowerCase().includes(query)
      );
      setHotelList(filteredList);
    }}
    />
  </div>
  <div className="nav-items">
    <ul>
      <li>
        <button className="filter-btn" onClick={setFilter}>
          {filterToggle? "Show ALl Restaurants": "Filter Top Rated Restaurants"}
        </button>
      </li>
      {isOnline ? (
        <li>🟢 Online</li>
      ): (
        <li className="red"> 🛑 Offline</li>
      )}

         <li>
            {" "}
            <Link to={"/"}>Home</Link>{" "}
          </li>
          <li>
            <Link to={"/grocery"}>Grocery</Link>
          </li>
          <li>
            {" "}
            <Link to={"/about"}>About us</Link>{" "}
          </li>
          <li>
            <Link to={"/contact"}>Contact us</Link>
          </li>
          <li>
            {" "}
            <Link to={"/cart"}>Cart</Link>
          </li>
          <li>{data.name}</li>
    </ul>
  </div>
  </div>
);
};
 export default Header;