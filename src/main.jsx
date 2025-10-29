import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'


createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
// i used reactoot strap by install npm install react-bootstrap bootstrap
// for carousel i used npm install react-slick slick-carousel
// axios for api calls npm install axios
//  i used dummyjson api for getting products data https://dummyjson.com/docs/products
//  for images i used public folder in react
//i used thunder for testing api calls
//  to run the project use npm start command in terminal
//react slick documentation https://react-slick.neostack.com/docs/get-started
//i used hooks useState and useEffect in home page to fetch products data from api and display in product card component  
