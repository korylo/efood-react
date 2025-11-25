// src/components/ProductCard.jsx
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    }));
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Pizzas': '🍕',
      'Burgers': '🍔',
      'Massas': '🍝',
      'Sobremesas': '🍰',
      'Bebidas': '🥤'
    };
    return icons[category] || '🍽️';
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {imageError ? (
          <div className="image-placeholder">
            <span className="placeholder-icon">{getCategoryIcon(product.category)}</span>
            <p>Imagem não disponível</p>
          </div>
        ) : (
          <>
            {imageLoading && (
              <div className="image-loading">
                <span>📸</span>
                <p>Carregando...</p>
              </div>
            )}
            <img 
              src={product.image} 
              alt={product.name}
              onError={handleImageError}
              onLoad={handleImageLoad}
              style={{ display: imageLoading ? 'none' : 'block' }}
            />
          </>
        )}
        {product.promotion && (
          <span className="promo-badge">-{product.discount}%</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-meta">
          <div className="rating">
            ⭐ {product.rating} ({product.reviews})
          </div>
          <div className="delivery-time">
            🕒 {product.deliveryTime} min
          </div>
        </div>
        
        <div className="product-footer">
          <span className="price">
            {product.promotion ? (
              <>
                <span className="old-price">
                  R$ {((product.price * 100) / (100 - product.discount)).toFixed(2)}
                </span>
                <span className="new-price">R$ {product.price.toFixed(2)}</span>
              </>
            ) : (
              `R$ ${product.price.toFixed(2)}`
            )}
          </span>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <span>+</span>
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;