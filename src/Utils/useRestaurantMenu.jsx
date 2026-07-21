import {useEffect, useState} from "react"
import { MenuAPI } from "./constants";
const useRestaurantMenu = (resId) => {
    const [menu, setMenu] = useState(null);


    const getRestaurantMenu = async () => {
        const rawData = await fetch(MenuAPI + resId);
        const json = await rawData.json();
        console.log(json);
        setMenu(json);
    };

    useState(()=>{
        getRestaurantMenu();
    }, []);

    
    return menu;
};

export default useRestaurantMenu;