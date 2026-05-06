import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Header"
import Products from "./pages/Products/Products"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Auth/Login"
import Register from "./pages/Auth/Register"
import AuthCheck from "./routes/AuthCheck"
import CreateProduct from "./pages/Products/Add"
import EditProduct from "./pages/Products/Edit"
import Category from "./pages/Category/Category"
import CreateCategory from "./pages/Category/Add"
import EditCategory from "./pages/Category/Edit"

function App() {
  return (
    <>
      <BrowserRouter>

        <Routes>
          <Route path="/" element={<AuthCheck><Navbar /></AuthCheck>}>
            {/* ALL child routes:
            Dashboard
            Products
            Category
            will render INSIDE Navbar */}

            <Route index element={<Dashboard />} /> {/* This is Outlet comes from side bar  */} 

            <Route path="products" element={<Products />} />
            <Route path="products/add" element={<CreateProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />


            <Route path="category" element={<Category />} />
            <Route path="category/add" element={<CreateCategory />} />
            <Route path="category/edit/:id" element={<EditCategory />} />

          </Route>

          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
