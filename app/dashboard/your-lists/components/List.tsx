import ListItem from "./ListItem";
import AddListItem from "./AddListItem";
import DeleteList from "./DeleteList";
import { ToDoList, ToDoListItem } from "@/app/lib/definitions";

export default function List({ listData }: { listData: ToDoList }) {
  const { listTitle, listItems, id } = listData;

  return (
    <div className="list-container flex" key={id}>
      <DeleteList placeholder="remove list" listId={id} />
      <h3>{listTitle}</h3>
      <ul>
        {listItems ? (
          listItems.map((item: ToDoListItem) => (
            <ListItem data={item} key={item.listId} />
          ))
        ) : (
          <p>There are no list items on this list</p>
        )}
        <AddListItem placeholder="+" listId={id} />
      </ul>
    </div>
  );
}
