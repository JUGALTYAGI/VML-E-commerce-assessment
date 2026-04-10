import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/productApi";
import { type Product } from "../types/product";

// nned to create a custom hook to fetch products using react-query and return the data, loading state and error state

export const useProducts = () => {
  const { data, isLoading, error } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // Cache data for 5 minutes
    refetchOnWindowFocus: false, // Disable refetching on window focus
    refetchOnReconnect: false, // Disable refetching on reconnect
    retry: 2, // Retry failed requests once
  });
  return { data, isLoading, error };
};
