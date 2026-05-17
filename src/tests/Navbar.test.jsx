import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "../components/Navbar";

test("renders navbar content correctly", () => {
  render(
    <BrowserRouter>
      <Navbar />
    </BrowserRouter>
  );

  expect(screen.getByText(/mahlon coffee shop/i)).toBeInTheDocument();
  expect(screen.getByText(/^home$/i)).toBeInTheDocument();
  expect(screen.getByText(/^shop$/i)).toBeInTheDocument();
  expect(screen.getByText(/^admin$/i)).toBeInTheDocument();
  expect(screen.getByText(/order now/i)).toBeInTheDocument();
});