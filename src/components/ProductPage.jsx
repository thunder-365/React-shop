import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Product from './Product';
import products from '../productArray';
import { useDispatch } from 'react-redux';
import { addCart } from '../counterCart'; 
import './Product_list.css';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();


  const product = products.find(p => p.id === Number(id));

  if (!product) return <p>Товар не найден</p>;

  return (
    <>
      <Link to="/cart">
        <button>Корзина</button>
      </Link>

      <div>
        <Product
          img={product.img}
          title={product.title}
          price={product.price}
          oldPrice={product.oldPrice}
        />
        <button onClick={() => dispatch(addCart(product))}>
          Добавить в корзину
        </button>
      </div>
    </>
  );
}
