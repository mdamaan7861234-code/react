import { logoURL } from "../utils/constants";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
       <Link to={"/"}>
        <img
          className="header-logo"
          src={logoURL}/>
        </Link> 
      </div>

      <div className="search-bar">
        <input placeholder="Search For Restaurants and Food" />
      </div>

      <div className="nav-items">
        <ul>
          <li>
          
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About us</Link>
          </li>
          <li>
            <Link to={"/Contact"}> Contact us</Link>

          </li>
          <li>
           
            <Link to={"/Cart"}>Cart</Link>
            
          </li>
          
        </ul>
      </div>
    </div>
  );
};


export default Header;