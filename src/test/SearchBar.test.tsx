import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import App from "../App";
import SearchBar from "../components/reusable/searchBar";

test("SearchBar displays the supplied query and reports edits to its parent", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const { getByRole } = render(
    <SearchBar
      label="Find titles"
      placeholder="Enter a title"
      value="book"
      onChange={onChange}
    />,
  );
  const input = getByRole("searchbox", { name: "Find titles" });

  expect(input).toHaveAttribute("placeholder", "Enter a title");

  expect(input).toHaveValue("book");
  await user.type(input, "s");
  expect(onChange).toHaveBeenCalledWith("books");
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
  ] as const)(
    "matches all terms in '%s' on one resource",
    async (query, name) => {
      const user = userEvent.setup();
      const { getByRole, getAllByRole } = render(<App />);
      await user.type(
        getByRole("searchbox", { name: /Search Resources/ }),
        query,
      );

      expect(getAllByRole("link")).toHaveLength(1);
      expect(getByRole("link", { name })).toBeInTheDocument();
    },
  );

  test("treats whitespace alone as an empty search", async () => {
    const user = userEvent.setup();
    const { getByRole, getAllByRole } = render(<App />);
    await user.type(
      getByRole("searchbox", { name: /Search Resources/ }),
      "   ",
    );
    expect(getAllByRole("link")).toHaveLength(6);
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
