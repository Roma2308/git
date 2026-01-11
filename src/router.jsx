import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home/Home";
import DetailDrink from "./pages/DetailDrink/DetailDrink";
import Ingredient from "./pages/Ingerdient/Ingerdient";
import Bukva from "./pages/Bukva/Bukva";
import Drink from "./components/Drink/Drink";

export const myRouter = createBrowserRouter([{
  path: "/",
  element: <Layout />,
  children: [
    {
      path: "/",
      element: <Home />
    },
    {
      path: "/drink/:id",
      element: <DetailDrink />
    },
    {
      path: "/ing/:id",
      element: <Ingredient />
    },
    {
      path: "/bukva",
      element: <Bukva />
    },
    {
      path: "/bukva/:letter",
      element: <Bukva />
    },
    {
      path: "/drinkk/:id",
      element: <Drink />
    },
  ]
}])