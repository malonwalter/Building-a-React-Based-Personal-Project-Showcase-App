import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ProductForm from "../components/ProductForm";

test("renders product form inputs correctly", () => {
  render(
    <BrowserRouter>
      <ProductForm addCoffee={vi.fn()} />
    </BrowserRouter>
  );

  expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/description/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/origin/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/price/i)).toBeInTheDocument();

  expect(screen.getByRole("button", { name: /add coffee/i })).toBeInTheDocument();
});