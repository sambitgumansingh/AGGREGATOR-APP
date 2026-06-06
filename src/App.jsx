import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Homepage";
import SearchResults from "./pages/searchresult";
import ProductDetail from "./pages/productdetails";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
      ''' footer className="bg-gray-800 text-white text-center py-4"'''
    </BrowserRouter>
  );
}