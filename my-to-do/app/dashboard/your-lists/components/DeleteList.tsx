"use client";
import { deleteList } from "@/app/actions/actions";
export default function DeleteList({
  listId,
}: {
  placeholder: string;
  listId: string;
}) {
  return <button onClick={() => deleteList(listId)}>Remove List</button>;
}
