import { createContext } from "react";

const HotelListContext = createContext({
  hotelList: null,
  setHotelList: () => {},
  setAllItems: () => {},
  allItems: null,
});

export default HotelListContext;
