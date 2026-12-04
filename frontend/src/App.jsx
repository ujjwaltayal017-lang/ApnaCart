import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import RegistrationPage from './pages/RegistrationPage'
import Home from './pages/Home'
import Home2 from './pages/Home2'
import Login from './pages/Login'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import { UserDataContext } from './context/UserContext'
import About from './pages/About'
import Collections from './pages/Collections'
import Product from './pages/Product'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import NotFound from './pages/NotFound'
import Ai from './components/Ai'


export default function App() {
  let { userData } = useContext(UserDataContext)
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";
    
  const guestHome = !userData && location.pathname === "/";

  return (
    <>
      {/* {!hideNavbar && <Nav />} */}
      {!hideNavbar && !guestHome && <Nav />}
      {/* <Nav /> */}
      <Routes>

        {/* <Route path="/" element={userData ? <Home /> : <Navigate to="/login" state={{ from: location.pathname }} />} /> */}

        <Route path="/" element={userData ? <Home /> : <Home2 />} />

        <Route path="/register" element={userData ? (<Navigate to={location.state?.from || "/"} />) : (<RegistrationPage />)} />

        <Route path="/login" element={userData ? (<Navigate to={location.state?.from || "/"} />) : (<Login />)} />

        <Route path="/about" element={userData ? <About /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/collections" element={userData ? <Collections /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/product" element={userData ? <Product /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/contact" element={userData ? <Contact /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/productdetail/:productId" element={userData ? <ProductDetail /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/cart" element={userData ? <Cart /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/placeorder" element={userData ? <PlaceOrder /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="/orders" element={userData ? <Orders /> : <Navigate to="/login" state={{ from: location.pathname }} />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

      {/* <Ai /> */}
      {!guestHome && <Ai />}
    </>
  )
}
