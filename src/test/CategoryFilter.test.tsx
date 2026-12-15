import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import App from "../App";
import CategoryFilter from "../components/reusable/categoryFilter";

test("CategoryFilter displays the supplied selection and reports changes to its parent", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const { getByRole, getAllByRole } = render(
    <CategoryFilter
      label="Format"
      options={[
        { label: "Hardcover", value: "hard" },
        { label: "Paperback", value: "paper" },
      ]}
      value="hard"
      onChange={onChange}
    />,
  );
  const dropdown = getByRole("combobox", { name: "Format" });

  expect(getAllByRole("option")).toHaveLength(2);
  expect(dropdown).toHaveDisplayValue("Hardcover");
  await user.selectOptions(dropdown, "Paperback");
  expect(onChange).toHaveBeenCalledWith("paper");
});

describe("category filter", () => {
  test("displays each category and default All option", () => {
    const { getByRole, getAllByRole } = render(<App />);
    const dropdown = getByRole("combobox", { name: /Category/ });

    expect(dropdown).toHaveValue("All");
    const categories = [
      "All",
      "Education",
      "Recreation",
      "Housing",
      "Public services",
    ];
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
    expect(
      getByRole("link", { name: /Library Digital Resources/ }),
    ).toBeInTheDocument();
    expect(
      getByRole("link", { name: /Library Maker Experiences/ }),
    ).toBeInTheDocument();
  });
});
