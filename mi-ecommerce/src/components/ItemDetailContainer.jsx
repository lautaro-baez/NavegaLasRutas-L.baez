import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../asyncMock';
import ItemList from './ItemList';
import { ChevronRight } from 'lucide-react';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const asyncFunc = categoryId ? getProductsByCategory : getProducts;

    asyncFunc(categoryId)
      .then(response => {
        setProducts(response);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  return (
    <main>
      {/* Mostramos el banner solo si no estamos filtrando por categoría (en el inicio) */}
      {!categoryId && (
        <div className="hero">
          <img src="/fondo_panaderia.jpg" alt="Fondo" className="hero-bg" />
          <div className="hero-content">
            <h1 className="hero-title">{greeting}</h1>
            <p className="hero-subtitle">Masa madre, ingredientes seleccionados y horneado artesanal.</p>
          </div>
        </div>
      )}

      <div className="main-content">
        <h2 className="section-header">
          {categoryId ? `Categoría: ${categoryId.toUpperCase()}` : 'Catálogo Completo'}
          <ChevronRight className="section-header-icon" />
        </h2>

        {/* Mientras carga mostramos un texto, cuando termina montamos la vista ItemList */}
        {loading ? (
          <p className="loading-text">Horneando productos...</p>
        ) : (
          <ItemList products={products} />
        )}
      </div>
    </main>
  );
};

export default ItemListContainer;

