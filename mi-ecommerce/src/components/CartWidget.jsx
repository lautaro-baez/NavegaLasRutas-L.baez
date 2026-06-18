import React from 'react';
import { ShoppingCart } from 'lucide-react';

const CartWidget = () => {
    return (
        <div className="cart-widget">
        <ShoppingCart className="cart-icon" />
        <span className="cart-badge">3</span>
        </div>
    );
};

export default CartWidget;
