import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../App";

test("app renders 6 ResourceCards", () => {});
const { getAllByRole } = render(<App />);
const resourceCards = getAllByRole("link");

expect(resourceCards).toHaveLength(6);

test("app renders each ResourceCards name", () => {
  const { getByRole } = render(<App />);

  expect(
    getByRole("link", {
      name: "Charlotte Mecklenburg Library Digital Resources",
    }),
  ).toBeInTheDocument();
  expect(
    getByRole("link", {
      name: "Charlotte Mecklenburg Library Maker Experiences",
    }),
  ).toBeInTheDocument();
  expect(
    getByRole("link", { name: "Mecklenburg County Tennis Courts" }),
  ).toBeInTheDocument();
  expect(
    getByRole("link", { name: "Mecklenburg County Greenways" }),
  ).toBeInTheDocument();
  expect(
    getByRole("link", { name: "House Charlotte Homeownership Assistance" }),
  ).toBeInTheDocument();
  expect(
    getByRole("link", {
      name: "Mecklenburg County Recycling and Disposal Centers",
    }),
  ).toBeInTheDocument();
});
