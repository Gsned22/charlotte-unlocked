import "./App.css";
import ResourceCard from "./components/resourceCard";
import { resources } from "./data/resources";

function App() {
  const resourceList = resources.map((resource) => {
    return (
      <ResourceCard
        id={resource.id}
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
          <p>Resource Count {resources.length}</p>
        </div>
      </section>
      {resourceList}
    </>
  );
}

export default App;
