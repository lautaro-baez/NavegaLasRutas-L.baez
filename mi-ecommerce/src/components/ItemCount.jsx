import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

const ItemCount = ({ stock, initial, onAdd }) => {
  const [quantity, setQuantity] = useState(initial);

  const increment = () => {
    if (quantity < stock) setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="item-count">
      <div className="count-controls">
        <button className="btn-count" onClick={decrement}>-</button>
        <span className="count-display">{quantity}</span>
        <button className="btn-count" onClick={increment}>+</button>
      </div>
      <button className="btn-agregar" onClick={() => onAdd(quantity)} disabled={!stock}>
        <ShoppingCart className="btn-icon" />
        Agregar {quantity} al carrito
      </button>
    </div>
  );
};

export default ItemCount;

export default ItemCount;