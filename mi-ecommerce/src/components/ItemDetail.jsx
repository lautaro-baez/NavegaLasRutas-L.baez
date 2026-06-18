import React from 'react';
import ItemCount from './ItemCount';

const ItemDetail = ({ name, img, category, description, price, stock }) => {
  const handleOnAdd = (quantity) => {
    console.log(`Se agregaron ${quantity} ${name} al carrito`);
  };

  return (
    <div className="detail-container">
      <div className="detail-img-box">
        <img src={img} alt={name} className="detail-img" />
      </div>
      <div className="detail-info-box">
        <span className="detail-category">Categoría: {category}</span>
        <h2 className="detail-title">{name}</h2>
        <p className="detail-description">{description}</p>
        <p className="detail-price">${price}</p>
        
        <div className="detail-stock">Stock disponible: {stock}</div>
        
        {/* Montamos el contador */}
        <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
      </div>
    </div>
  );
};

export default ItemDetail;
