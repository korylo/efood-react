import React from 'react';
import { useDispatch } from 'react-redux';
import { removeFromCart } from '../features/cart/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderBottom: '1px solid #ddd', padding: '10px 0'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src={item.image} width='50' />
        <div>
          <h4>{item.title}</h4>
          <p>Qtd: {item.quantity}</p>
        </div>
      </div>
      <div>
        <p>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}</p>
        <button onClick={() => dispatch(removeFromCart(item.id))}>Remover</button>
      </div>
    </div>
  );
}
