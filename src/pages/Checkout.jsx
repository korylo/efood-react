// src/pages/CheckoutPage.jsx
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { clearCart } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';

const CheckoutPage = () => {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    paymentMethod: 'credit'
  });

  // Cálculo em tempo real
  const calculatedTotal = items.reduce((total, item) => {
    return total + (Number(item.price) * item.quantity);
  }, 0);
  
  const deliveryFee = 5.00;
  const finalTotal = calculatedTotal + deliveryFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular processamento
    setTimeout(() => {
      setOrderCompleted(true);
      dispatch(clearCart());
    }, 2000);
  };

  if (items.length === 0 && !orderCompleted) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Carrinho vazio</h2>
          <p>Adicione itens ao carrinho antes de finalizar o pedido.</p>
          <Link to="/" className="back-to-menu">Voltar ao Cardápio</Link>
        </div>
      </div>
    );
  }

  if (orderCompleted) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">🎉</div>
          <h2>Pedido Confirmado!</h2>
          <p>Seu pedido está sendo preparado e chegará em 30-40 minutos.</p>
          <p className="order-number">
            <strong>Número do pedido:</strong> #{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <Link to="/" className="new-order-btn">Fazer Novo Pedido</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Finalizar Pedido</h1>
      
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h3>Dados de Entrega</h3>
          
          <div className="form-group">
            <label>Nome completo *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Seu nome completo"
            />
          </div>
          
          <div className="form-group">
            <label>Endereço de entrega *</label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Rua, número, bairro"
            />
          </div>
          
          <div className="form-group">
            <label>Telefone *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="(11) 99999-9999"
            />
          </div>
          
          <div className="form-group">
            <label>Forma de pagamento *</label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
            >
              <option value="credit">Cartão de Crédito</option>
              <option value="debit">Cartão de Débito</option>
              <option value="pix">PIX</option>
              <option value="cash">Dinheiro</option>
            </select>
          </div>
        </form>

        <div className="order-summary">
          <h3>Resumo do Pedido</h3>
          
          <div className="order-items">
            {items.map(item => (
              <div key={item.id} className="order-item">
                <div className="item-info">
                  <span className="item-quantity">{item.quantity}x</span>
                  <span className="item-name">{item.name}</span>
                </div>
                <span className="item-price">R$ {(Number(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="order-totals">
            <div className="total-line">
              <span>Subtotal:</span>
              <span>R$ {calculatedTotal.toFixed(2)}</span>
            </div>
            <div className="total-line">
              <span>Taxa de entrega:</span>
              <span>R$ {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="total-line final-total">
              <span>Total:</span>
              <span>R$ {finalTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            type="submit" 
            className="confirm-order-btn"
            onClick={handleSubmit}
          >
            Confirmar Pedido
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;