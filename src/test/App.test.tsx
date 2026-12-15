import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import App from "../App";

test("app initially renders all 6 ResourceCards", () => {
  const { getAllByRole } = render(<App />);

  expect(getAllByRole("link")).toHaveLength(6);
});

test("dynamically renders resource count based on Resources rendered", async () => {
  const user = userEvent.setup();
  const { getByRole, getByText, getAllByRole } = render(<App />);
  const searchBar = getByRole("searchbox", { name: /Search Resources/ });

  await user.type(searchBar, "library");

  expect(getAllByRole("link")).toHaveLength(2);
  expect(getByText("Showing 2 of 6 resources")).toBeInTheDocument();
});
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

describe("combined filters", () => {
  test("clearing a multiword search restores the selected category", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole, getByText } = render(<App />);
    const search = getByRole("searchbox", { name: /Search Resources/ });
    const dropdown = getByRole("combobox", { name: /Category/ });

    await user.selectOptions(dropdown, "Recreation");
    await user.type(search, "explore mecklenburg");
    expect(getAllByRole("link")).toHaveLength(1);
    expect(getByRole("link", { name: /Greenways/ })).toBeInTheDocument();

    await user.clear(search);
    expect(dropdown).toHaveValue("Recreation");
    expect(getAllByRole("link")).toHaveLength(2);
    expect(getByText("Showing 2 of 6 resources")).toBeInTheDocument();
  });

  test("combines search and category and preserves search when All is restored", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole, getByText } = render(<App />);
    const dropdown = getByRole("combobox", { name: /Category/ });

    await user.type(getByRole("searchbox", { name: /Search Resources/ }), "Explore");
    expect(getAllByRole("link")).toHaveLength(2);

    await user.selectOptions(dropdown, "Education");
    expect(getAllByRole("link")).toHaveLength(1);
    expect(getByRole("link", { name: /Library Maker Experiences/ })).toBeInTheDocument();
    expect(getByText("Showing 1 of 6 resources")).toBeInTheDocument();

    await user.selectOptions(dropdown, "All");
    expect(getAllByRole("link")).toHaveLength(2);
    expect(getByRole("link", { name: /Greenways/ })).toBeInTheDocument();
  });
});

describe("clear filters button", () => {
  test("clears a search and restores all resources", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    const search = getByRole("searchbox", { name: /Search Resources/ });

    await user.type(search, "library");
    expect(getAllByRole("link")).toHaveLength(2);
    await user.click(getByRole("button", { name: /clear filters/i }));

    expect(search).toHaveValue("");
    expect(getAllByRole("link")).toHaveLength(6);
  });

  test("resets both filters from an empty result and restores the count", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole, getByText, queryByText } = render(<App />);
    const search = getByRole("searchbox", { name: /Search Resources/ });
    const category = getByRole("combobox", { name: /Category/ });

    await user.type(search, "library");
    await user.selectOptions(category, "Recreation");
    expect(getByText("Showing 0 of 6 resources")).toBeInTheDocument();

    await user.click(getByRole("button", { name: /clear filters/i }));

    expect(search).toHaveValue("");
    expect(category).toHaveValue("All");
    expect(queryByText(/No resources found/i)).not.toBeInTheDocument();
    expect(getAllByRole("link")).toHaveLength(6);
    expect(getByText("Showing 6 of 6 resources")).toBeInTheDocument();
  });
});
