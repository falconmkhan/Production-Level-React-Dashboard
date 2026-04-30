import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Header"
import Products from "./pages/Products/Products"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Auth/Login"
import Register from "./pages/Auth/Register"
import AuthCheck from "./routes/AuthCheck"
import CreateProduct from "./pages/Products/Add"
import EditProduct from "./pages/Products/Edit"

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <Navbar /> */}
        <AuthCheck>
          <Routes>
            <Route path="/" element={<Navbar />}>
              <Route index element={
        // <AuthCheck>

                <Dashboard />
                //  {/* </AuthCheck> */}
              }
               />
              <Route path="products" element={<Products />} />
              <Route path="products/add" element={<CreateProduct />} />
              <Route path="products/edit/:id" element={<EditProduct />} />

            </Route>
          </Routes>
        </AuthCheck>

        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
