import React, { useState, useMemo } from "react";
import { useProducts } from "../hooks/useProducts";
import { type Product } from "../types/product";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";

import ProductCard from "./productCard";

const ITEMS_PER_PAGE = 9;

const ProductList: React.FC = () => {
  const { data, isLoading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // Filter products based on search term
  const filteredData = useMemo(() => {
    if (!data) return [];
    return data?.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  // const renderedList = useMemo(() => {
  //   return data?.map((product: Product) => (
  //     <ProductCard key={product.id} product={product} />
  //   ));
  // }, [data]);

  const visibleProducts = data?.slice(0, visibleCount) || [];

  const loadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const hasMore = visibleCount < data?.length;

  const loaderRef = useInfiniteScroll({
    hasMore,
    loadMore,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;
  if (data?.length === 0) return <div>No products available</div>;

  return (
    <div>
      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul className="product-card-container">
        {searchTerm.length === 0
          ? visibleProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))
          : filteredData.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </ul>
      <div ref={loaderRef} style={{ height: 40 }} />
    </div>
  );
};

export default ProductList;
