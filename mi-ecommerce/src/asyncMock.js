const products = [
  { id: '1', name: "Baguette Clásica", price: 1500, category: 'panes', img: "/baguette.png ", stock: 10, description: "Baguette tradicional francesa de corteza crujiente y miga alveolada. Horneada con masa madre." },
  { id: '2', name: "Medialunas (Docena)", price: 4200, category: 'facturas', img: "/medialunas.png", stock: 15, description: "Clásicas medialunas de manteca, suaves y almibaradas, ideales para el desayuno o la merienda." },
  { id: '3', name: "Pan de Campo", price: 2500, category: 'panes', img: "/pan_de_campo.png", stock: 8, description: "Hogaza rústica de pan de campo, miga densa y sabor intenso. Perfecto para acompañar comidas." },
  { id: '4', name: "Pan Flauta", price: 1800, category: 'panes', img: "/pan_flauta.png", stock: 12, description: "Pan flauta tradicional argentino, ideal para preparar los mejores sándwiches." },
  { id: '5', name: "Pan Árabe (Pack x6)", price: 2200, category: 'panes', img: "/pan-arabe.png", stock: 20, description: "Pan pita suave y ligero, perfecto para rellenar o acompañar dips." },
  { id: '6', name: "Vigilantes (Docena)", price: 4000, category: 'facturas', img: "/vigilantes.png", stock: 10, description: "Facturas alargadas con crema pastelera y azúcar, un clásico indispensable." }
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 1000);
  });
};

export const getProductsByCategory = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.filter(prod => prod.category === categoryId));
    }, 1000);
  });
};

export const getProductById = (itemId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === itemId));
    }, 1000);
  });
};