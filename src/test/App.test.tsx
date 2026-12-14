import { expect, test } from "vitest";
import { render } from "@testing-library/react";
import App from "../App";

test("app renders 6 ResourceCards", () => {
  const { getByText } = render(<App />);

  expect(
    getByText("Charlotte Mecklenburg Library Digital Resources"),
  ).toBeInTheDocument();
  expect(
    getByText("Charlotte Mecklenburg Library Maker Experiences"),
  ).toBeInTheDocument();
  expect(getByText("Mecklenburg County Tennis Courts")).toBeInTheDocument();
  expect(getByText("Mecklenburg County Greenways")).toBeInTheDocument();
  expect(
    getByText("House Charlotte Homeownership Assistance"),
  ).toBeInTheDocument();
  expect(
    getByText("Mecklenburg County Recycling and Disposal Centers"),
  ).toBeInTheDocument();
});
