"use client";

import { addList } from "@/app/actions/actions";
import { useSearchParams } from "next/navigation";

export default function AddNewList({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();

  return (
    <div className="relative flex flex-1 shrink-0">
      <form action={addList}>
        <label htmlFor="add" className="sr-only" hidden>
          Add
        </label>
        <input
          name="add"
          className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
          placeholder={placeholder}
          defaultValue={searchParams.get("query")?.toString()}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
