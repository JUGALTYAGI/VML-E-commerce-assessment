// src/components/ProductList.tsx

import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "./components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import PriceSort from "./components/PriceSort";

const ITEMS_PER_PAGE = 9;

const ProductList: React.FC = () => {
  const { data, isLoading, isError } = useProducts();

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortType, setSortType] = useState("");

  const sortedProducts = useMemo(() => {
    if (!data) return [];

    const sorted = [...data];

    if (sortType === "low") {
      sorted.sort((a, b) => a.price - b.price);
    }

    if (sortType === "high") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [data, sortType]);

  const visibleProducts = useMemo(() => {
    return sortedProducts.slice(0, visibleCount);
  }, [sortedProducts, visibleCount]);

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

      if (bottom) {
        setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Something went wrong</p>;

  return (
    <div>
      <PriceSort onChange={setSortType} />

      <div className="productGrid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
