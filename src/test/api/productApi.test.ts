import axios from "axios";
import { fetchProducts } from "../../api/productApi";
import { vi, describe, test, expect, afterEach } from "vitest";

vi.mock("axios");

const mockedAxios = axios as unknown as {
  get: ReturnType<typeof vi.fn>;
};

describe("fetchProducts", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  test("should fetch products successfully", async () => {
    const mockProducts = [
      { id: 1, title: "iPhone" },
      { id: 2, title: "Samsung" },
    ];

    mockedAxios.get.mockResolvedValue({
      data: { products: mockProducts },
    });

    const result = await fetchProducts();

    expect(result).toEqual(mockProducts);
  });

  test("should call correct API endpoint", async () => {
    mockedAxios.get.mockResolvedValue({
      data: { products: [] },
    });

    await fetchProducts();

    expect(mockedAxios.get).toHaveBeenCalledWith(
      "https://dummyjson.com/products"
    );
  });

  test("should return empty array if API returns no products", async () => {
    mockedAxios.get.mockResolvedValue({
      data: { products: [] },
    });

    const result = await fetchProducts();

    expect(result).toEqual([]);
  });

  test("should throw error if axios request fails", async () => {
    const mockError = new Error("Network Error");

    mockedAxios.get.mockRejectedValue(mockError);

    await expect(fetchProducts()).rejects.toThrow("Network Error");
  });

  test("should log error when request fails", async () => {
    const mockError = new Error("API failed");

    mockedAxios.get.mockRejectedValue(mockError);

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(fetchProducts()).rejects.toThrow();

    expect(consoleSpy).toHaveBeenCalledWith(
      "Error fetching products:",
      mockError
    );

    consoleSpy.mockRestore();
  });
});
