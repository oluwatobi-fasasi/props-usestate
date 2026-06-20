import { useState } from "react";

function ProductCard({ productName, price, category }) {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="product-card">
      <h3>{productName}</h3>
      <p className="category">Category: {category}</p>
      <p className="price">${price}</p>
      <button 
        className={`cart-btn ${cartCount > 0 ? 'active' : ''}`} 
        onClick={() => setCartCount(cartCount + 1)}
      >
        {cartCount === 0 ? "Add to Cart" : `Added ${cartCount} times`}
      </button>
    </div>
  );
}

export default ProductCard;