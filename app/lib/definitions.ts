import { UUID } from "crypto";

export type ToDoListItem = {
  id: string;
  listId: string;
  item: string;
  completeBy: Date;
  completed: boolean;
};

export type ToDoList = {
  id: string;
  accountRef: string;
  listTitle: string;
  listItems: ToDoListItem[];
};

export type UserAccount = {
  id?: UUID;
  email?: string;
  password?: string;
  toDoLists?: ToDoList[];
};
