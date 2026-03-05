"use client";
import { addListItems } from "@/app/actions/actions";
export default function AddListItem({
  placeholder,
  listId,
}: {
  placeholder: string;
  listId: string;
}) {
  return (
    <form action={addListItems} className="bg-blue-900">
      {" "}
      <input type="hidden" name="listId" value={listId} />
      <div>
        <label htmlFor="item" className="" hidden>
          Add List Item
        </label>
        <input
          name="item"
          className="p-5"
          type="text"
          placeholder={placeholder}
        />
      </div>
      <div>
        <label htmlFor="completed">Have you done this yet?</label>
        <input
          type="checkbox"
          name="completed"
          id="completed"
          defaultValue={"0"}
        />
      </div>
      <div>
        <label htmlFor="completedBy">When complete?</label>
        <input type="date" name="completedBy" id="completedBy" />
      </div>
      <button type="submit" className="p-10">
        Add item{" "}
      </button>
    </form>
  );
}
