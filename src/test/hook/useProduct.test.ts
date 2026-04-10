import { renderHook } from "@testing-library/react";
import { useProducts } from "../../hooks/useProducts";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../api/productApi";
import { vi } from "vitest";

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn(),
}));

vi.mock("../api/productApi", () => ({
  fetchProducts: vi.fn(),
}));

const mockedUseQuery = useQuery as unknown as ReturnType<typeof vi.fn>;

describe("useProducts hook", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  test("should call useQuery with correct configuration", () => {
    mockedUseQuery.mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    });

    renderHook(() => useProducts());

    expect(useQuery).toHaveBeenCalledWith({
      queryKey: ["products"],
      queryFn: fetchProducts,
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 2,
    });
  });

  test("should return data when query succeeds", () => {
    const mockProducts = [
      { id: 1, title: "iPhone" },
      { id: 2, title: "Samsung" },
    ];

    mockedUseQuery.mockReturnValue({
      data: mockProducts,
      isLoading: false,
      error: null,
    });

    const { result } = renderHook(() => useProducts());

    expect(result.current.data).toEqual(mockProducts);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test("should return loading state", () => {
    mockedUseQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });

    const { result } = renderHook(() => useProducts());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  test("should return error state", () => {
    const mockError = new Error("API failed");

    mockedUseQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: mockError,
    });

    const { result } = renderHook(() => useProducts());

    expect(result.current.error).toBe(mockError);
    expect(result.current.isLoading).toBe(false);
  });
});
