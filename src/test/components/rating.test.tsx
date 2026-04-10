// src/__tests__/Rating.test.tsx

import { render, screen } from "@testing-library/react";
import Rating from "../../components/rating";

describe("Rating Component", () => {
  it("renders 5 stars", () => {
    render(<Rating rating={3} />);

    const stars = screen.getAllByText(/⭐|☆/);
    expect(stars).toHaveLength(5);
  });

  it("renders correct filled stars", () => {
    render(<Rating rating={4} />);

    const filledStars = screen.getAllByText("⭐");
    expect(filledStars).toHaveLength(4);
  });

  it("rounds rating correctly", () => {
    render(<Rating rating={3.6} />);

    const filledStars = screen.getAllByText("⭐");
    expect(filledStars).toHaveLength(4);
  });

  it("renders all empty stars when rating is 0", () => {
    render(<Rating rating={0} />);

    const emptyStars = screen.getAllByText("☆");
    expect(emptyStars).toHaveLength(5);
  });
});
