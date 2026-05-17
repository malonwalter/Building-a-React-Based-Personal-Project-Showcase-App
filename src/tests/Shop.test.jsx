import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Shop from "../pages/Shop";

test("renders shop page correctly", () => {
  render(
    <BrowserRouter>
      <Shop />
    </BrowserRouter>
  );

  expect(
    screen.getByText(/our coffee collection/i)
  ).toBeInTheDocument();

  expect(document.querySelector(".grid")).toBeInTheDocument();
});