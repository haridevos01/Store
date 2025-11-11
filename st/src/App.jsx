import React from 'react'
import { BrowserRouter ,Route,Routes} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CartPage from './pages/CartPage';
import ProductDetails from './pages/ProductDetails'
import { CartProvider } from './context/CartContext'
const App = () => {
  return (
    <CartProvider>
    <BrowserRouter>
    <Navbar/>
   
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/product/:id' element={<ProductDetails/>}/>
      <Route path="/cart" element={<CartPage />} />

    </Routes>

     </BrowserRouter>
     </CartProvider>
  );
}

export default App