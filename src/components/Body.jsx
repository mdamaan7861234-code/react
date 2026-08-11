import { Link } from "react-router-dom";
import { swiggyURL } from "../utils/constants";
import { restaurantsArr } from "../utils/mockData";
import RestaurantCard, {withDiscountLable} from "./RestaurantCard";
import { Shimmer } from "./Shimmer";
import { useState, useEffect, useContext } from "react";
import useOnlineStatus from "../Utils/useOnlineStatus";
import HotelListContext from "../Utils/HotelListContext";
 
const Body = () => {
  const hotelContext = useContext(HotelListContext);
  if (!hotelContext) return null;
  const { hotelList, setHotelList, setAllItems } = hotelContext;
  const DiscountRestaurantCard = withDiscountLable(RestaurantCard);
  // const [Count, setCount] = useState(second)
const isOnline = useOnlineStatus();
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const response = await fetch(swiggyURL);
    const data = await response.json();
    const restaurants = data.data.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    console.log(restaurants);

    setAllItems(restaurants);
    setHotelList(restaurants);
    console.log("hotel list", restaurants);
  };

  if(!isOnline){
    return(
      <div className="body">
        <h1 style={{padding: "10vh 1.5rem", textAlign: "center"}}>
          🔴 you are offline. please check your internet connection
        </h1>
      </div>
    );
  }

  if (hotelList == null) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="res-container">
        {hotelList.map((resObj) => {
          return (
            // <Link to={`/restaurant/${resObj?.info?.id}`} key={resObj?.info?.id}>
            //   {" "}
            //   <RestaurantCard resDetail={resObj?.info} />{" "}
            // </Link>
            <Link to={`/restaurant/${resObj?.info?.id}`} key={resObj?.info?.id}>
              {" "}
              {
                resObj?.info?.aggregatedDiscountInfoV3 ? <DiscountRestaurantCard resDetail={resObj?.info}/> : <RestaurantCard resDetail={resObj?.info} />
              }
              {" "}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Body;