import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows Prathmesh's portfolio and project list", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /building useful software, with purpose/i })
  ).toBeInTheDocument();
  expect(screen.getAllByText("Prathmesh Patil")).toHaveLength(2);
  expect(screen.getByRole("heading", { name: "Digital Dairy Farm Management" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Smart College ERP" })).toBeInTheDocument();
  expect(screen.getByText("Veracity Software · Pune")).toBeInTheDocument();
  expect(screen.getAllByText("placeholder")).toHaveLength(3);
});
