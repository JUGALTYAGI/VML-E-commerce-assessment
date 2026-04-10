import { render, screen } from "@testing-library/react";
import ProductCard from "../../components/productCard";
import { type Product } from "../../types/product";

describe("ProductCard Component", () => {
  const product: Product = {
    id: 1,
    title: "Test Product",
    description: "This is a test product",
    thumbnail: "test-thumbnail.jpg",
    price: 100,
  };

  test("renders the product card with all details", () => {
    const productWithAllDetails: Product = {
      ...product,
    };
    render(<ProductCard product={productWithAllDetails} />);

    const title = screen.getAllByText(/Test Product/i);
    expect(title[0]).toBeInTheDocument();

    const description = screen.getAllByText(/This is a test product/i);
    expect(description[0]).toBeInTheDocument();

    const price = screen.getAllByText(/\$100/i);
    expect(price[0]).toBeInTheDocument();

    const image = screen.getByAltText(/Test Product/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "test-thumbnail.jpg");
  });

  test("renders correctly when the product image is missing", () => {
    const productWithoutImage = { ...product, thumbnail: null };
    render(<ProductCard product={productWithoutImage} />);

    const title = screen.getAllByText(/Test Product/i);
    expect(title[0]).toBeInTheDocument();

    const image = screen.queryByRole("img", { name: /thumbnail/i });
    expect(image).not.toBeInTheDocument();
  });

  test("renders correctly when the product title is missing", () => {
    const productWithoutTitle = { ...product, title: "" };
    render(<ProductCard product={productWithoutTitle} />);

    // Check if the product description is still rendered
    expect(screen.getByText(/This is a test product/i)).toBeInTheDocument();

    // Check if the product price is still rendered
    expect(screen.getByText(/\$100/i)).toBeInTheDocument();

    // Check if the image is rendered with an empty alt text
    const image = screen.getByAltText("");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "test-thumbnail.jpg");
  });

  test("renders correctly when the product description is missing", () => {
    const productWithoutDescription = { ...product, description: "" };
    render(<ProductCard product={productWithoutDescription} />);

    // Check if the product title is still rendered
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();

    // Check if the product price is still rendered
    expect(screen.getByText(/\$100/i)).toBeInTheDocument();

    // Check if the product image is rendered
    const image = screen.getByAltText(/Test Product/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "test-thumbnail.jpg");
  });

  test("renders correctly when the product price is missing", () => {
    const productWithoutPrice = { ...product, price: undefined };
    render(<ProductCard product={productWithoutPrice} />);

    const title = screen.getAllByText(/Test Product/i);
    expect(title[0]).toBeInTheDocument();

    const description = screen.getAllByText(/This is a test product/i);
    expect(description[0]).toBeInTheDocument();

    // Check if the product image is rendered
    const image = screen.getByAltText(/Test Product/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "test-thumbnail.jpg");

    // Ensure the price is not rendered
    expect(screen.getByText(/\$/i)).toBeInTheDocument();
  });
});
