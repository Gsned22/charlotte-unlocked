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

describe("Search Resources", () => {
  test("is case insensitive", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    const searchBar = getByRole("searchbox", { name: /Search Resources/ });

    await user.type(searchBar, "LiBrarY");

    expect(getAllByRole("link")).toHaveLength(2);
  });

  describe("by category", () => {
    test("displays resources by searched category and excludes unrelated resources", async () => {
      const user = userEvent.setup();
      const { getByRole, getAllByRole } = render(<App />);
      const searchBar = getByRole("searchbox", { name: /Search Resources/ });

      await user.type(searchBar, "Education");

      expect(getAllByRole("link")).toHaveLength(2);
    });
  });
  describe("by name", () => {
    test("displays resources by searched name and excludes unrelated resources", async () => {
      const user = userEvent.setup();
      const { getByRole, getAllByRole } = render(<App />);
      const searchBar = getByRole("searchbox", { name: /Search Resources/ });

      await user.type(searchBar, "Charlotte Mecklenburg Library");

      expect(getAllByRole("link")).toHaveLength(2);
    });
  });
  describe("by description", () => {
    test("displays resources by searched description and excludes unrelated resources", async () => {
      const user = userEvent.setup();
      const { getByRole, getAllByRole } = render(<App />);
      const searchBar = getByRole("searchbox", { name: /Search Resources/ });

      await user.type(searchBar, "Explore");

      expect(getAllByRole("link")).toHaveLength(2);
    });
  });
  test.each([
    ["library digital", /Library Digital Resources/],
    ["digital library", /Library Digital Resources/],
    ["  DIGITAL   library audiobooks  ", /Library Digital Resources/],
    ["education tools maker", /Library Maker Experiences/],
  ] as const)("matches all terms in '%s' on one resource", async (query, name) => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    await user.type(getByRole("searchbox", { name: /Search Resources/ }), query);

    expect(getAllByRole("link")).toHaveLength(1);
    expect(getByRole("link", { name })).toBeInTheDocument();
  });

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

  test("treats whitespace alone as an empty search", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    await user.type(getByRole("searchbox", { name: /Search Resources/ }), "   ");
    expect(getAllByRole("link")).toHaveLength(6);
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
  describe("unmatched query", () => {
    test("rejects terms that only match different resources", async () => {
      const user = userEvent.setup();
      const { getByRole, queryAllByRole, getByText } = render(<App />);
      const search = getByRole("searchbox", { name: /Search Resources/ });

      await user.type(search, "library tennis");
      expect(queryAllByRole("link")).toHaveLength(0);
      expect(getByText("Showing 0 of 6 resources")).toBeInTheDocument();

      await user.clear(search);
      expect(queryAllByRole("link")).toHaveLength(6);
    });

    test("shows an empty state only while nothing matches", async () => {
      const user = userEvent.setup();
      const { getByRole, queryByText } = render(<App />);
      const search = getByRole("searchbox", { name: /Search Resources/ });

      expect(queryByText(/No resources found/i)).not.toBeInTheDocument();
      await user.type(search, "library tennis");
      expect(queryByText(/No resources found/i)).toBeInTheDocument();
      await user.clear(search);
      expect(queryByText(/No resources found/i)).not.toBeInTheDocument();
    });
  });
});

describe("category filter", () => {
  test("displays each category and default All option", () => {
    const { getByRole, getAllByRole } = render(<App />);
    const dropdown = getByRole("combobox", { name: /Category/ });

    expect(dropdown).toHaveValue("All");
    const categories = ["All", "Education", "Recreation", "Housing", "Public services"];
    expect(getAllByRole("option")).toHaveLength(categories.length);
    for (const name of categories) {
      expect(getByRole("option", { name })).toBeInTheDocument();
    }
  });

  test("displays resources filtered by category", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    const dropdown = getByRole("combobox", { name: /Category/ });

    await user.selectOptions(dropdown, "Education");

    expect(getAllByRole("link")).toHaveLength(2);
    expect(getByRole("link", { name: /Library Digital Resources/ })).toBeInTheDocument();
    expect(getByRole("link", { name: /Library Maker Experiences/ })).toBeInTheDocument();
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
