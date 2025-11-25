// src/pages/Cart.jsx - Versão com cálculo em tempo real
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  // Cálculo em tempo real como fallback
  const calculatedTotal = items.reduce((total, item) => {
    return total + (Number(item.price) * item.quantity);
  }, 0);

  const deliveryFee = 5.00;
  const finalTotal = calculatedTotal + deliveryFee;

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione alguns produtos deliciosos!</p>
          <Link to="/" className="continue-shopping">Continuar Comprando</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Meu Carrinho</h1>
      
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="item-image" />
            
            <div className="item-details">
              <h3>{item.name}</h3>
              <p className="item-price">R$ {Number(item.price).toFixed(2)}</p>
            </div>
            
            <div className="quantity-controls">
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                className="quantity-btn"
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
            
            <div className="item-total">
              R$ {(Number(item.price) * item.quantity).toFixed(2)}
            </div>
            
            <button 
              onClick={() => dispatch(removeFromCart(item.id))}
              className="remove-btn"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-line">
          <span>Subtotal:</span>
          <span>R$ {calculatedTotal.toFixed(2)}</span>
        </div>
        <div className="summary-line">
          <span>Taxa de entrega:</span>
          <span>R$ {deliveryFee.toFixed(2)}</span>
        </div>
        <div className="summary-line total">
          <span>Total:</span>
          <span>R$ {finalTotal.toFixed(2)}</span>
        </div>
        
        <div className="cart-actions">
          <button 
            onClick={() => dispatch(clearCart())}
            className="clear-cart-btn"
          >
            Limpar Carrinho
          </button>
          <Link to="/checkout" className="checkout-btn">
            Finalizar Pedido
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;