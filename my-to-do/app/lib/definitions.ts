interface ListItem {
  item: string;
  completeBy: Date;
  completed: boolean;
}

export type ToDoList = {
  id: string;
  accountRef: string;
  listTitle: string;
  listItems: ListItem[];
};
