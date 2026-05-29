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
import Wishlist from "./pages/Wishlist";
import ROUTES from "./api/routes";
import TopPopular from "./pages/TopPopular";

function App() {

  return (
    <>
      {/* <h6 className="text-5xl my-2 mx-5">Hello</h6> */}
      {/* <Login /> */}
      <Toaster position="top-center" />
      <Navbar/>
      <Routes>

        <Route element={<PublicRoue />}>
          <Route path={ROUTES.LOGIN} element={<Login/>} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
          <Route element={<ResetPasswordProtectedRoute />}>
            <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
          </Route>
          <Route path={ROUTES.SIGNUP} element={<SignUp/>} />
        </Route>

        <Route path={ROUTES.PAGE_NOT_FOUND} element={<PageNotFound/>} />

        <Route element={<ProctedRoute />}>
          <Route path={ROUTES.HOME} element={<Home/>}/>
          <Route path={ROUTES.PRODUCTS} element={<AllProduct/>}/>
          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />}/>
          <Route path={ROUTES.CART} element={<Cart/>}/>
          <Route path={ROUTES.WISHLIST} element={<Wishlist />}/>
          <Route path={ROUTES.TOP_POPULAR} element={<TopPopular />} />
        </Route>
        
      </Routes>
      <Footer />
    </>
  )
}

export default App




