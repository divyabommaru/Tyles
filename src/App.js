import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Topbar from "./Components/Topbar";
import Navbar from "./Components/Navbar";
import AllTiles from "./Components/AllTiles";
//import TopNavbar from "./Components/TopNavbar";
import ShopLayout from "./Components/ShopLayout";
import SingleProductPage from "./Components/SingleProductPage";
import ColorSection from "./Components/ColorSection";
import TopNavbar from "./Components/TopNavbar";
import Testimonial from "./Components/Testimonial";
import Footer from "./Components/Footer";
import SignIn from "./Components/SignIn";
import CartPage from "./Components/CartPage";
import WishlistPage from "./Components/WishlistPage";
import FeaturedProducts from "./Components/FeaturedProducts";
import Gallery from "./Components/Gallery";
import NewArrivals from "./Components/NewArrivals"; 
import Categories from "./Components/Categories";
import Hero from "./Components/Hero";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
           <Topbar/>
           <Navbar/>
            <Hero />
            <Categories/>
            <NewArrivals />
            <Gallery />
            
            <FeaturedProducts />
              <ShopLayout />
              <ColorSection />
              <Testimonial />
              <Footer />
            </>
          }
        />
        <Route
          path="/tiles/:category?"

          element={
            <>
            <Topbar/>
              <AllTiles />
              <Footer /> {/* Optional: You can keep Footer here */}
            </>
          }
        />
        {/* Single Product Page */}
        <Route
          path="/product/:id"
          element={
            <>
            
              <SingleProductPage />
              <Footer /> {/* Optional: You can keep Footer here */}
            </>
          }
        />
        {/* ✅ Sign In Page */}
        <Route
          path="/signin"
          element={
            <>
              
              <SignIn />
              <Footer />
            </>
          }
        />
        <Route
  path="/cart"
  element={
    <>
 
      <CartPage />
       <Footer />
    </>
  }
/>
 {/* ✅ Wishlist Page */}
        <Route
          path="/wishlist"
          element={
            <>
            
              <WishlistPage />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
