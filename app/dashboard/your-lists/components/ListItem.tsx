import DeleteListItem from "./DeleteListItem";

export default function ListItem({ data }: { data: any }) {
  const { item, id } = data;

  return (
    <li className="list-item-container" key={id}>
      <DeleteListItem listItemId={id} />
      {item}
    </li>
  );
}
