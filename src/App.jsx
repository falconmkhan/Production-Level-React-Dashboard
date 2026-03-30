import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Header"
import Products from "./pages/Products/Products"
import Dashboard from "./pages/Dashboard"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <Navbar /> */}

        <Routes>  
          <Route path="/" element={<Navbar />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          </Route>
        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
