import React from "react";
import { type Product } from "../types/product";
import Image from "./imgae";
import Rating from "./rating";

import "../styles/productCard.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <li className="product-card">
      <Image src={product?.images} alt={product?.title} />
      <h3 className="product-title">{product?.title}</h3>
      <p className="product-description">{product?.description}</p>
      <p className="product-price">${product?.price}</p>
      <Rating rating={product?.rating} />
    </li>
  );
};

export default React.memo(ProductCard);
