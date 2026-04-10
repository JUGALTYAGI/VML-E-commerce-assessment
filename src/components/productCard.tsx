import React from "react";
import { type Product } from "../types/product";

import "../styles/productCard.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <li className="product-card">
      {product?.thumbnail && (
        <img
          src={product?.thumbnail}
          alt={product?.title}
          className="product-image"
          loading="lazy"
        />
      )}
      <h3 className="product-title">{product?.title}</h3>
      <p className="product-description">{product?.description}</p>
      <p className="product-price">${product?.price}</p>
    </li>
  );
};

export default React.memo(ProductCard);
