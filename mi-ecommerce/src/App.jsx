import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import './index.css'; 

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        {/* Ruta inicio (todos los productos) */}
        <Route path="/" element={<ItemListContainer greeting="¡El auténtico sabor artesanal en tu mesa!" />} />
        
        {/* Ruta categorías (dinámica, sirve para /panes y /facturas) */}
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        
        {/* Ruta detalle del producto (dinámica) */}
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        
        {/* Ruta 404 para URLs no encontradas */}
        <Route path="*" element={<h1 className="error-404">404 NOT FOUND - Página no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
