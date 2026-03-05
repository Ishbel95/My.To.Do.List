import List from "./List";

export default async function AllLists({
  query,
  currentPage,
  listData,
}: {
  query: string;
  currentPage: number;
  listData: any;
}) {
  const { username, todoLists, id } = listData.account;
  const filteredTodDoLists = query
    ? todoLists.filter(
        ({ listTitle }: { listTitle: string }) => listTitle === query,
      )
    : todoLists;
  const totalPages = filteredTodDoLists.length / 3;
  return (
    <section key={id}>
      {" "}
      <h1>Hi {username.toUpperCase()} check out your to dos</h1>
      {filteredTodDoLists.map((lists) => (
        <List listData={lists} key={id} />
      ))}{" "}
      {/* <Pagination totalPages={totalPages} /> */}
    </section>
  );
}
