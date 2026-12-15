import { useState } from "react";
import "./App.css";
import ResourceCard from "./components/resourceCard";
import { resources } from "./data/resources";

const categories = [...new Set(resources.map((resource) => resource.category))];

function App() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All");

  function clearFilters() {
    setSearchValue("");
    setSelectedCategoryFilter("All");
  }

  const searchTerms = searchValue.toLowerCase().match(/\S+/g) ?? [];
  const filteredResources = resources.filter((resource) => {
    const searchableText =
      `${resource.name} ${resource.description} ${resource.category}`.toLowerCase();
    const matchesSearch = searchTerms.every((term) => searchableText.includes(term));

    const matchesCategory =
      selectedCategoryFilter === "All" ||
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
      <div>
        <label>
          Search Resources{" "}
          <input
            type="search"
            placeholder="Try tennis, audiobooks, or cycling..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </label>
      </div>
      <label>
        Category
        <select
          value={selectedCategoryFilter}
          onChange={(e) => setSelectedCategoryFilter(e.target.value)}
        >
          <option value="All">All</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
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
