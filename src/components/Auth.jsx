import react from "react";
import { Outlet } from "react-router-dom"


const Auth = () => {
    return(
        <div>This section is about Authentication
       <Outlet/>


       Signup karo nai to nhi anai dete
       
        </div>
    )
}
export default Auth;