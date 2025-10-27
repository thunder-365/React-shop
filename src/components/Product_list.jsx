import React,  { useState, useMemo, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Product from './Product';
import './Product_list.css'; 
import products from '../productArray';
import { debounce } from "lodash";
import Breadcrumbs from './Breadcrumbs';

export default function Product_list(){

const [categoryF, setCategory]=useState("all")
const [search, setSearch]=useState("")
 const [input, setInput] = useState("");

 const debouncedSearch = useCallback(
    debounce((value) => setSearch(value), 500),
    []
  );

const filtered = useMemo(() => {
    if (categoryF === "all") {
      if (categoryF === "all"&& search.length>=3) {
      return  [...products].filter(item => item.title.toLowerCase().includes(search.toLowerCase()));
    } else{
      return products;
    }
      
    }
      if (categoryF === "Filtr") {
      return [...products].sort((a, b) => a.title.localeCompare(b.title));;

      
    } else {
      return products.filter(item => item.category === categoryF);
    }
  }, [categoryF, search]);

    return(
    <>
    <Breadcrumbs/>
      <div className="categories">
        <button onClick={() => setCategory("all")}>Все</button>
        <button onClick={() => setCategory("t-short")}>Футболки</button>
        <button onClick={() => setCategory("sweet")}>Свитшот</button>
        <button onClick={() => setCategory("kup")}>Купальники</button>
        <button onClick={() => setCategory("Filtr")}>Фильтровать товары по имени</button>
        <input  value={input} onChange={e=> {setInput(e.target.value); debouncedSearch(e.target.value)}}></input>
      </div>
    <div className="product_grid">
      {filtered.map(item => (
        <Link key={item.id} to={`/shop/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <Product
          key={item.id}
          img={item.img}
          title={item.title}
          price={item.price}
          oldPrice={item.oldPrice}
        />
        </Link>
      ))}
    </div>
    
    
    </>



    );
}