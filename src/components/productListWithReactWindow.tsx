// src/components/ProductList.tsx

import React, { useMemo, useState, useCallback } from "react";
// import { FixedSizeGrid as Grid } from "react-window";
// import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
// import { useDebounce } from "../hooks/useDebounce";

const COLUMN_COUNT = 3;
const CARD_HEIGHT = 320;
const CARD_WIDTH = 260;
const ITEMS_PER_LOAD = 9;

const ProductList: React.FC = () => {
  const { data, isLoading, isError } = useProducts();

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [sortType, setSortType] = useState("");

  const debouncedSort = useDebounce(sortType);

  const sortedProducts = useMemo(() => {
    if (!data) return [];

    const sorted = [...data];

    if (debouncedSort === "low") {
      sorted.sort((a, b) => a.price - b.price);
    }

    if (debouncedSort === "high") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [data, debouncedSort]);

  const visibleProducts = sortedProducts.slice(0, visibleCount);

  const rowCount = Math.ceil(visibleProducts.length / COLUMN_COUNT);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
  }, []);

  const hasMore = visibleCount < sortedProducts.length;

  const loaderRef = useInfiniteScroll({
    hasMore,
    loadMore,
  });

  const Cell = ({ columnIndex, rowIndex, style }: any) => {
    const index = rowIndex * COLUMN_COUNT + columnIndex;

    if (index >= visibleProducts.length) return null;

    const product = visibleProducts[index];

    return (
      <div style={style}>
        <ProductCard product={product} />
      </div>
    );
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div>
      <select onChange={(e) => setSortType(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Price: Low → High</option>
        <option value="high">Price: High → Low</option>
      </select>

      <Grid
        columnCount={COLUMN_COUNT}
        columnWidth={CARD_WIDTH}
        height={700}
        rowCount={rowCount}
        rowHeight={CARD_HEIGHT}
        width={COLUMN_COUNT * CARD_WIDTH}
      >
        {Cell}
      </Grid>

      <div ref={loaderRef} style={{ height: 50 }} />
    </div>
  );
};

export default ProductList;
