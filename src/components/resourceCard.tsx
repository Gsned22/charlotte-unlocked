import type { Resource } from "../types/resource";

type ResourceCardProps = Omit<Resource, "id">;

export default function ResourceCard({
  name,
  description,
  category,
  cost,
  website,
}: ResourceCardProps) {
  return (
    <div>
      <a href={website}>{name}</a>
      <div>{category}</div>
      <div>{description}</div>
      <div>{cost}</div>
    </div>
  );
}
