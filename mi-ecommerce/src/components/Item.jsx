import React from 'react';
import { Link } from 'react-router-dom';

const Item = ({ id, name, price, img }) => {
  return (
    <div className="card">
      <div className="card-img-container">
        <img src={img} alt={name} className="card-img" />
      </div>
      <div className="card-info">
        <h3 className="card-title">{name}</h3>
        <p className="card-price">${price}</p>
        {/* Este Link nos enviará a la ruta de detalle */}
        <Link to={`/item/${id}`} className="btn-agregar">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;