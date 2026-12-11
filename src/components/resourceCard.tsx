import type { Resource } from "../types/resource";

export default function ResourceCard({ ...props }: Resource) {
  return (
    <div>
      <a href={props.website}>{props.name}</a>
      <div>{props.category}</div>
      <div>{props.description}</div>
      <div>{props.cost}</div>
    </div>
  );
}
