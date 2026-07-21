import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./src/AppLayout";
import About from "./src/components/About";
import Contact from "./src/components/contact";
import Error from "./src/components/error";
import Body from "./src/components/Body";
import Cart from "./src/components/cart";
import Signin from "./src/components/Signin";
import Signup from "./src/components/Signup";
import Auth from "./src/components/Auth";
import RestaurantMenu from "./src/components/RestaurantMenu";

const Grocery = lazy(() => import("./src/components/Grocery"));

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/Contact",
        element: <Contact />,
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/Cart",
        element: <Cart />,
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },
      {
        path: "/Grocery",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
    //   {
    //     path: "/Auth",
    //     element: <Auth />,
    //     children: [
    //       {
    //         path: "/signup",
    //         element: <Signup />,
    //       },
    //       {
    //         path: "/signin",
    //         element: <Signin />,
    //       },
    //     ],
    //   },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<RouterProvider router={appRouter} />);

