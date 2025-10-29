import './Product.css';

import {useState,useEffect} from 'react';
import ProductCarousel from '../../Components/ProductCarousel/ProductCarousel';
import { useCart } from '../../context/CartContext';
import axios from 'axios'; 
import { useParams } from 'react-router-dom';

function Product(){
  const {id}=useParams();
  console.log("product id:",id);
    const[product,setProduct]=useState({});
    useEffect(()=>{
      async function productDetails()
      { 
        if(id){
       let product=await axios.get('https://dummyjson.com/products/'+id)
       console.log("product data:",product.data);
       setProduct(product.data);}
      }
      productDetails();
    },[])
    const { addToCart } = useCart();

    return(
        <>
        <div className='ProductPage d-flex'>
            <div className='productImagesDiv halfDiv d-flex justify-content-center align-items-center'>
                <ProductCarousel images={product.images}/>
                
            </div>
            <div className='productInfoDiv halfDiv d-flex justify-content-center align-items-center '> 
               <div>
                <h1>{product.title}</h1>
             
               
                 <h3> price:${product.price}</h3>
                 <h4>Category: {product.category}</h4>
                 <p>{product.description}</p>
                 <button
                   className='btn btn-danger'
                   onClick={() => {
                     addToCart({
                       id: product.id,
                       title: product.title,
                       price: product.price,
                       thumbnail: product.thumbnail || (product.images && product.images[0])
                     })
                   }}
                 >
                   Add to Cart
                 </button>
               </div>
               
                </div> 

        </div>
        </>
    )
}
export default Product;