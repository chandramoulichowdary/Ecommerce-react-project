import Carousel from '../../Components/Carousel/Carousel';
import CategaryCard from '../../Components/CategaryCard';
import'./Home.css';
import React, { use } from 'react';
import axios from 'axios';
import { useEffect,useState } from 'react';
import ProductCard from '../../Components/ProductCard';

//in every page the file name should be as the component name 
function Home() {
    const [storeProducts,setStoreProducts]=useState([]);
    useEffect(() => {
       async function getProducts(){
        let k= await axios.get('https://dummyjson.com/products')
        setStoreProducts(k.data.products);
       Console.log(k.data.products);
    }
    getProducts();
}, []);
    return(
        <>
        <Carousel/>
        <h1>Categries</h1>
        <div className='d-flex justify-content-center'>
           
           <br/>
            <CategaryCard fileName={'shoes.webp'} categaryName={'shoes'}/>
            <CategaryCard fileName={'phones.jpg'} categaryName={'Phones'}/>
            <CategaryCard fileName={'shirt.jpg'} categaryName={'Shirts'}/>
            <CategaryCard fileName={'watches.jpg'} categaryName={'watches'}/>
        </div>
        <br/>
        <h1 style={{display:"flex",justifyContent:'center'}}>Products </h1>
        <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'20Px'}}>
            
            {storeProducts&&storeProducts.length>1 && storeProducts.map((product)=>{
                return <ProductCard product={product}/>
            })
            }
        </div>
        
        </>
    )
}
export default Home;
