import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, reset } from '../counterCart'; 
import { Link } from 'react-router-dom';
import './Product_list.css';

export default function Cart() {
  
  const cart = useSelector((state) => state.cart.cart);

  
  const dispatch = useDispatch();

  return (
    <div className="cart_page">
      <Link to="/shop">
        <button>Магазин</button>
      </Link>

      <h1>Корзина</h1>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart_item">
              <img src={item.img} alt={item.title} width="50" />
              <span>{item.title}</span>
              <span>{item.price} €</span>
              <button onClick={() => dispatch(removeFromCart(index))}>
                Удалить
              </button>
            </div>
          ))}
          <button onClick={() => dispatch(reset())}>
            Очистить корзину
          </button>
        </>
      )}
    </div>
  );
}
