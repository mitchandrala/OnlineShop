import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import Home from "./pages/Home"
import { Toaster } from "react-hot-toast";
import SignUp from "./pages/SignUp"
import PageNotFound from "./pages/PageNotFound"
import AllProduct from "./pages/AllProduct"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart"
import ProctedRoute from "./Components/ProctedRoute"
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import PublicRoue from "./Components/PublicRoue";
import ResetPasswordProtectedRoute from "./Components/ResetPasswordProtectedRoute";

function App() {

  return (
    <>
      {/* <h6 className="text-5xl my-2 mx-5">Hello</h6> */}
      {/* <Login /> */}
      <Toaster position="top-center" />
      <Navbar/>
      <Routes>

        <Route element={<PublicRoue />}>
          <Route path="/login" element={<Login/>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route element={<ResetPasswordProtectedRoute />}>
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>
          <Route path="/signup" element={<SignUp/>} />
        </Route>

        <Route path="*" element={<PageNotFound/>} />

        <Route element={<ProctedRoute />}>
          <Route path="/" element={<Home/>}/>
          <Route path="/products" element={<AllProduct/>}/>
          <Route path="/product/:id" element={<ProductDetail />}/>
          <Route path="/cart" element={<Cart/>}/>
        </Route>
        
      </Routes>
      <Footer />
    </>
  )
}

export default App
