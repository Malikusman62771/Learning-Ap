import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import About from "./Components/About/About";
import Pricing from "./Components/Pricing/Pricing";
import Courses from "./Components/Courses/Courses";
import CourseDetail from "./Components/Course-Detail/Detail";
import Cart from "./Components/Cart/Cart";
import Checkout from "./Components/Check-Out/Check-out";
import Receipt from "./Components/Receipt/Receipt";
import MyCourses from "./Components/MyCourses/MyCourses";
import Contact from "./Components/Contact/Contact";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";

export default function App() {
  return (
    <CartProvider>
      
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/receipt" element={<Receipt />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      
    </CartProvider>
  );
}
