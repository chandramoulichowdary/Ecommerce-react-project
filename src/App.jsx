import './App.css'
import StoreNavbar from './Components/Navbar/StoreNavbar'
import Home from './Pages/Home/Home'
import Product from './Pages/Product/Product'
import CartPage from './Pages/Cart/Cart'
import {Route, Routes}from 'react-router-dom'

function App() {
  

  return (
    <div style={{overflow:"hidden"}}>
   <StoreNavbar/>
  <Routes>
   <Route path='/' element={<Home/>}/>
   <Route path='/product/:id' element={<Product/>}/>
   <Route path='/cart' element={<CartPage/>} />
  </Routes>
   
     {/* <Home/>*/ }
    </div>
  )
}

export default App
