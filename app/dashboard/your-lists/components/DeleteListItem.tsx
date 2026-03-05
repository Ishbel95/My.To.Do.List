"use client";
import { deleteListItems } from "@/app/actions/actions";
export default function DeleteListItem({ listItemId }: { listItemId: string }) {
  return (
    <button onClick={() => deleteListItems(listItemId)}>Remove List</button>
  );
}
