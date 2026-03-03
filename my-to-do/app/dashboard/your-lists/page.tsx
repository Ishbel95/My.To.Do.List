import Link from "next/link";

import List from "./components/List";
import { Suspense } from "react";
import AddNewList from "./components/AddNewList";
import AllLists from "./components/AllLists";
import Pagination from "./components/Pagination";

export default async function Page(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const listData = await fetch("/api/getToDos", {
    headers: { accountRef: "MYTODO-200002" },
  });
  return (
    <section>
      <Suspense fallback={<h1>Just gathering the lists</h1>}>
        <AllLists query={query} currentPage={currentPage} listData={listData} />
        <AddNewList placeholder="Add a new list" />
        <button>Save Changes</button>{" "}
      </Suspense>
    </section>
  );
}
