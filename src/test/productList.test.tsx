import { render, screen, fireEvent } from "@testing-library/react";
import { vi, type Mock } from "vitest";
import { useProducts } from "../hooks/useProducts";

import ProductList from "../components/productList";

vi.mock("../hooks/useProducts", () => ({
  useProducts: vi.fn(),
}));

const mockedUseProducts = useProducts as Mock;

const mockProducts = [
  {
    id: 1,
    title: "Test Product",
    description: "Test Description",
    thumbnail: "test.jpg",
    price: 100,
  },
];

describe("App component", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  test("renders loading state when data is being fetched", () => {
    mockedUseProducts.mockReturnValue({
      data: [],
      isLoading: true,
      error: null,
    });
    render(<ProductList />);
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test("renders error message when there is an error", () => {
    mockedUseProducts.mockReturnValue({
      data: [],
      isLoading: false,
      error: "Failed to fetch products",
    });
    render(<ProductList />);
    expect(screen.getByText(/Error loading products/i)).toBeInTheDocument();
  });

  test("renders product list when data is available", () => {
    mockedUseProducts.mockReturnValue({
      data: mockProducts,
      isLoading: false,
      error: null,
    });
    render(<ProductList />);
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Description/i)).toBeInTheDocument();
    expect(screen.getByText(/\$100/i)).toBeInTheDocument();
  });

  test("renders empty state when no products are available", () => {
    mockedUseProducts.mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    });
    render(<ProductList />);
    expect(screen.getByText(/No products available/i)).toBeInTheDocument();
  });

  test("renders filtered product list based on search term", () => {
    mockedUseProducts.mockReturnValue({
      data: [
        {
          id: 1,
          title: "Test Product 1",
          description: "Description 1",
          thumbnail: "test1.jpg",
          price: 50,
        },
        {
          id: 2,
          title: "Another Product",
          description: "Description 2",
          thumbnail: "test2.jpg",
          price: 75,
        },
      ],
      isLoading: false,
      error: null,
    });
    render(<ProductList />);

    const input = screen.getByPlaceholderText("Search products...");

    fireEvent.change(input, {
      target: { value: "Test" },
    });

    expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    expect(screen.queryByText("Another Product")).not.toBeInTheDocument();

    // const searchInput = screen.getByPlaceholderText(
    //   /Search products.../i
    // ) as HTMLInputElement;
    // searchInput.value = "Test";
    // searchInput.dispatchEvent(new Event("input"));

    // expect(screen.getByText(/Test Product 1/i)).toBeInTheDocument();
    // expect(screen.getByText(/Another Product/i)).not.toBeInTheDocument();
  });

  test("renders search input", () => {
    mockedUseProducts.mockReturnValue({
      data: mockProducts,
      isLoading: false,
      error: null,
    });

    render(<ProductList />);

    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });

  test("renders all products when search term is cleared", () => {
    mockedUseProducts.mockReturnValue({
      data: [
        {
          id: 1,
          title: "Test Product 1",
          description: "Description 1",
          thumbnail: "test1.jpg",
          price: 50,
        },
        {
          id: 2,
          title: "Another Product",
          description: "Description 2",
          thumbnail: "test2.jpg",
          price: 75,
        },
      ],
      isLoading: false,
      error: null,
    });
    render(<ProductList />);

    const searchInput = screen.getByPlaceholderText(
      /Search products.../i
    ) as HTMLInputElement;
    searchInput.value = "Test";
    searchInput.dispatchEvent(new Event("input"));

    // Clear the search term
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));

    expect(screen.getByText(/Test Product 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Another Product/i)).toBeInTheDocument();
  });

  test("shows empty list when search returns no result", () => {
    mockedUseProducts.mockReturnValue({
      data: mockProducts,
      isLoading: false,
      error: null,
    });

    render(<ProductList />);

    const input = screen.getByPlaceholderText("Search products...");

    fireEvent.change(input, { target: { value: "nokia" } });

    expect(screen.queryAllByTestId("product")).toHaveLength(0);
  });
});
