// src/components/Header.jsx
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  console.log('🔢 Header - Itens no carrinho:', cartItems);
  console.log('🔢 Header - Total de itens:', itemCount);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🍕 E-Food</h1>
        </Link>
        
        <nav className="navigation">
          <Link to="/" className="nav-link">Cardápio</Link>
          <Link to="/cart" className="nav-link cart-link">
            🛒 Carrinho
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;