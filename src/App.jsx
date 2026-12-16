import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./pages/Home.jsx";
import AddProduct from "./pages/AddProduct.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <>
       <BrowserRouter>
          <Navbar />
          <Routes>
             <Route path="/" element={ <Home/> } />
             <Route path="/addProduct" element={<AddProduct/>} />
          </Routes>
       </BrowserRouter>
    </>
  )
}

export default App

//django :8000  react :5173
// dan.com
// npm install bootstrap react-router
// pages [Home, AddProduct]
//
