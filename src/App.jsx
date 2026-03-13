import { Route,Routes } from "react-router-dom";
import Login from "./assets/Components/global/Login";
import PageNotFound from "./assets/Components/Pages/PageNotFound";
import DashBoard from "./assets/Components/Pages/DashBoard";
import Category from "./assets/Components/global/Category";
import Sidebar1 from "./assets/Components/global/Sidebar";
import AddCategory from "./assets/Components/global/AddCategory";
import PrivateRoute from "./assets/Components/global/PrivateRoute";
import Products from "./assets/Components/global/Products";
import AddProducts from "./assets/Components/global/AddProducts";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Login" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route element={<Sidebar1 />}>
          <Route path="/DashBoard" element={<DashBoard />} />
          <Route path="/addCategory" element={<AddCategory />} />
          <Route path="/category" element={<Category />} />
          <Route path="/products" element={<Products/>}/>
          <Route path="/addProducts" element={<AddProducts/>}/>
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App

