import { useState } from "react";
import "./App.css";
import SearchBar from "./components/reusable/searchBar";
import CategoryFilter from "./components/reusable/categoryFilter";
import ResourceCard from "./components/resourceCard";
import { resources } from "./data/resources";

const allCategories = "All";
const categoryOptions = [
  allCategories,
  ...new Set(resources.map((resource) => resource.category)),
].map((category) => ({ label: category, value: category }));

function App() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] =
    useState(allCategories);

  function clearFilters() {
    setSearchValue("");
    setSelectedCategoryFilter(allCategories);
  }

  const searchTerms = searchValue.toLowerCase().match(/\S+/g) ?? [];
  const filteredResources = resources.filter((resource) => {
    const searchableText =
      `${resource.name} ${resource.description} ${resource.category}`.toLowerCase();
    const matchesSearch = searchTerms.every((term) =>
      searchableText.includes(term),
    );

    const matchesCategory =
      selectedCategoryFilter === allCategories ||
      resource.category === selectedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  const mappedResources = filteredResources.map((resource) => {
    return (
      <ResourceCard
        key={resource.id}
        name={resource.name}
        description={resource.description}
        category={resource.category}
        cost={resource.cost}
        website={resource.website}
      />
    );
  });

  return (
    <>
      <section id="center">
        <div>
          <h1>Charlotte unlocked</h1>
          <h2>Discover what your city has to offer.</h2>
          <p>
            Showing {filteredResources.length} of {resources.length}{" "}
            resources{" "}
          </p>
        </div>
      </section>
      <SearchBar
        label="Search Resources"
        placeholder="Try tennis, audiobooks, or cycling..."
        value={searchValue}
        onChange={setSearchValue}
      />
      <CategoryFilter
        label="Category"
        options={categoryOptions}
        value={selectedCategoryFilter}
        onChange={setSelectedCategoryFilter}
      />
      <button type="button" onClick={clearFilters}>
        Clear filters
      </button>
      {filteredResources.length === 0 ? (
        <p role="status">No resources found.</p>
      ) : (
        mappedResources
      )}
    </>
  );
}

export default App;
